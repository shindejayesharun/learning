import bs4
from langchain_community.document_loaders import WebBaseLoader
# Note: For dynamic websites (JS-heavy like SPAs), you'd use PlaywrightURLLoader or SeleniumURLLoader instead.

print("-" * 50)
print("MODULE 1 - WEB SCRAPING FOR RAG")
print("We use WebBaseLoader (which uses BeautifulSoup under the hood)")
print("to extract text from standard HTML websites.")
print("-" * 50)

# 1. Basic Web Loading
TARGET_URL = "https://lilianweng.github.io/posts/2023-06-23-agent/"
print(f"\n1. Scraping URL: {TARGET_URL}")

# WebBaseLoader simply fetches the HTML and extracts all text by default.
basic_loader = WebBaseLoader(TARGET_URL)
basic_docs = basic_loader.load()

print(f"Basic Loader extracted {len(basic_docs)} document(s).")
print("Preview of first 300 characters:")
# Notice how the basic loader often includes a lot of whitespace, navbars, and footer text
print(basic_docs[0].page_content[:300].strip())

print("\n" + "="*50)

# 2. Targeted Web Loading (The Professional Way)
print("\n2. Targeted Scraping (Parsing only the main content)")
print("Websites have headers, footers, and sidebars. We don't want to feed that noise to our LLM.")
print("We use BeautifulSoup SoupStrainer to target specific HTML tags/classes.")

# We inspect the target website's HTML and see the main article is usually under
# specific classes. For Lilian Weng's blog, the content is in:
# <article class="post-content"> or similar. Let's strain for common content tags.
bs4_strainer = bs4.SoupStrainer(
    # We only want to keep the title, headers, and main article text
    class_=("post-title", "post-header", "post-content") 
)

targeted_loader = WebBaseLoader(
    web_paths=(TARGET_URL,),
    bs_kwargs={"parse_only": bs4_strainer}
)

targeted_docs = targeted_loader.load()

print(f"Targeted Loader extracted {len(targeted_docs)} document(s).")
print("Preview of first 300 characters (Notice the difference? No navbars!):")
print(targeted_docs[0].page_content[:300].strip())

print("\nSummary: Always use targeted scraping (SoupStrainer) if you know the structure of the target website.")
print("If the website relies on JavaScript to render content, you must use LangChain's PlaywrightURLLoader.")
