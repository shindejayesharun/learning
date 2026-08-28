# 9.2.2 Prompt Templates & Output Formatting

To build production applications around LLMs, prompts cannot be static text files. Developers must structure prompts dynamically using template engines, design robust system instructions, and enforce predictable output structures (like JSON or XML) that code parsers can safely process.

---

## 9.2.2.1 Prompt Templates

A **Prompt Template** is a reproducible prompt design that accepts a dictionary of user variables and compiles them into a finalized string context.

### 1. F-String Templates
The simplest form of templating in Python, ideal for basic variable interpolation:

```python
template = """
You are a helpful customer service assistant.
Translate the following query into {language}:
"{user_query}"
"""

# Compilation
final_prompt = template.format(language="Spanish", user_query="My order has not arrived yet.")
```

### 2. Jinja2 Templates
For complex prompts that require conditional logic (if/else), loops, or formatting macros:

```python
from jinja2 import Template

jinja_template = """
You are an expert system. Categorize the user request.
Available Categories:
{% for category in categories %}
- {{ category }}
{% endfor %}

User Request: "{{ request_text }}"
{% if format == "json" %}
Output format: Enclose your category in a JSON block like: {{"{category: 'n'}"}}
{% else %}
Output format: Just print the category name directly.
{% endif %}
"""

# Compilation
template = Template(jinja_template)
compiled = template.render(
    categories=["Billing", "Technical Support", "Feedback"],
    request_text="I want to cancel my subscription.",
    format="json"
)
```

### 3. LangChain Prompt Templates
LangChain provides wrapper classes that handle validation, schema enforcement, and serializing prompts to disk.

```python
from langchain_core.prompts import PromptTemplate, ChatPromptTemplate

# Standard String Prompt Template
prompt = PromptTemplate.from_template("Summarize the following article in {sentence_count} sentences:\n{article}")
formatted_str = prompt.format(sentence_count=3, article="Artificial Intelligence...")

# Chat-Specific Message Template
chat_template = ChatPromptTemplate.from_messages([
    ("system", "You are an expert data analyst named {bot_name}. Answer user questions using SQL queries."),
    ("user", "Extract user signup trends for the month of {month}."),
])
formatted_messages = chat_template.format_messages(bot_name="DataBot", month="October")
```

---

## 9.2.2.2 System Prompts

The **System Prompt** (often called system instructions or system role) is a high-priority instruction set sent to the model that establishes its global behaviors, operational constraints, and style constraints.

```
                  ┌──────────────────────────────────────────────┐
                  │                System Prompt                 │
                  │   - Establishes global constraints           │
                  │   - Sets response tone/style                 │
                  │   - Defines output formatting rules          │
                  └──────────────────────┬───────────────────────┘
                                         │
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │                 User Prompt                  │
                  │   - Contains query-specific data             │
                  │   - Placed in context below System Prompt     │
                  └──────────────────────────────────────────────┘
```

### Key Elements of an Enterprise System Prompt
1.  **Identity/Role**: Who is the model? (*"You are a Senior Software Engineer reviewing code..."*)
2.  **Task Description**: What is the primary objective? (*"Identify performance bugs and security vulnerabilities..."*)
3.  **Constraints (Guardrails)**: What must the model **not** do? (*"Do not suggest changes that modify the public API footprint. If no bugs are found, output exactly 'No issues'."*)
4.  **Output Format Enforcer**: What structure should the output match? (*"Always enclose recommendations in a markdown table format with headers: File, Line, Issue, Suggestion."*)

### System Prompt Template Example

```markdown
Role: You are a secure Database Migration assistant.
Context: The user will provide SQL tables. Your job is to convert them to PostgreSQL syntax.
Constraints:
- Never execute commands.
- Never output explanatory conversational text (e.g. "Sure, here is your table").
- Only output the raw SQL block enclosed in a code snippet.
- If the schema contains unsupported types, comment the warning directly within the SQL.
```

---

## 9.2.2.3 Output Formatting & Output Parsers

LLMs output unstructured strings. To build software pipelines around them, we must parse this text into structured data types (e.g., Python Pydantic models or JSON dictionaries).

### 1. Structured JSON Output Enforcement via Prompting
To force the model to output valid JSON, combine system instructions with a JSON schema specification:

```
[System Prompt]
You are a sentiment analyzer. Analyze the review and output EXACTLY a JSON dictionary matching this schema:
{
  "sentiment": "Positive" | "Neutral" | "Negative",
  "score": float (from -1.0 to 1.0),
  "summary_phrase": "string"
}
Do not write any introductory or concluding text. Do not wrap the JSON in code markdown fences.
```

### 2. LangChain Pydantic Output Parser
To enforce type safety and automated parsing in Python, use the `PydanticOutputParser`:

```python
from typing import List
from pydantic import BaseModel, Field
from langchain_core.output_parsers import PydanticOutputParser
from langchain_core.prompts import PromptTemplate

# 1. Define target data structure using Pydantic
class RecipeInfo(BaseModel):
    recipe_name: str = Field(description="Name of the recipe")
    ingredients: List[str] = Field(description="List of ingredients required")
    cook_time_minutes: int = Field(description="Total cook time in minutes")

# 2. Initialize the parser
parser = PydanticOutputParser(pydantic_object=RecipeInfo)

# 3. Inject parsing instructions into the prompt template
prompt = PromptTemplate(
    template="Provide a recipe for {dish}.\n{format_instructions}",
    input_variables=["dish"],
    partial_variables={"format_instructions": parser.get_format_instructions()}
)

# get_format_instructions() appends JSON formatting rules:
# "The output should be formatted as a JSON instance that conforms to the JSON schema below..."
print(parser.get_format_instructions())
```

### Output Parser Pipeline Integration
In LangChain Expression Language (LCEL), the parser is chained directly to the model output:

```python
# LCEL chain
chain = prompt | model | parser

# Running the pipeline directly outputs a parsed Pydantic object
recipe_object = chain.invoke({"dish": "Chocolate Cake"})
print(recipe_object.recipe_name)
print(recipe_object.cook_time_minutes)
```
