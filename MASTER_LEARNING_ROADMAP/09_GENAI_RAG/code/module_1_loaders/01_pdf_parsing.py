import os
import urllib.request
from langchain_community.document_loaders import PyPDFLoader
import pdfplumber
# Unstructured is another heavy option, we'll keep it commented out for basic usage to save install time, 
# but it's the industry standard for messy enterprise PDFs.
# from langchain_community.document_loaders import UnstructuredPDFLoader

# 1. Download a Sample PDF for testing
SAMPLE_PDF_URL = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
PDF_PATH = "sample.pdf"

if not os.path.exists(PDF_PATH):
    print(f"Downloading sample PDF from {SAMPLE_PDF_URL}...")
    urllib.request.urlretrieve(SAMPLE_PDF_URL, PDF_PATH)
    print("Download complete!\n")

print("-" * 50)
print("METHOD 1: Using PyPDFLoader (LangChain Built-in)")
print("Pros: Very fast, easy to use, extracts basic text well.")
print("Cons: Fails badly on multi-column layouts, tables, and images.")
print("-" * 50)

# Load the PDF
loader_pypdf = PyPDFLoader(PDF_PATH)
# PyPDFLoader returns a list of Document objects (one per page)
pages_pypdf = loader_pypdf.load()

print(f"PyPDF loaded {len(pages_pypdf)} pages.")
if pages_pypdf:
    print("Preview of Page 1 (PyPDF):")
    # We print a small slice so it doesn't flood the terminal
    print(pages_pypdf[0].page_content[:200].strip())
    print(f"Metadata extracted by PyPDF: {pages_pypdf[0].metadata}")


print("\n" + "-" * 50)
print("METHOD 2: Using pdfplumber (For Tables and Layouts)")
print("Pros: Excellent at extracting tables, bounding boxes, and preserving visual layout.")
print("Cons: Slower than PyPDF, requires more manual processing if not using LangChain's wrapper.")
print("-" * 50)

# While LangChain has a PDFPlumberLoader, it's highly instructive to see how to use the underlying library
# for complex extraction (like tables) which standard loaders often miss.
extracted_text_plumber = []
with pdfplumber.open(PDF_PATH) as pdf:
    print(f"pdfplumber loaded {len(pdf.pages)} pages.")
    
    # Let's extract text from the first page
    first_page = pdf.pages[0]
    
    # 1. Standard text extraction (preserves visual layout better)
    text = first_page.extract_text()
    if text:
        print("Preview of Page 1 (pdfplumber text):")
        print(text[:200].strip())
        
    # 2. Table Extraction (this is where pdfplumber shines!)
    # The dummy PDF doesn't have tables, but here is how you would do it:
    tables = first_page.extract_tables()
    if tables:
        print(f"\nFound {len(tables)} tables on page 1!")
        for row in tables[0]: # Print first table
            print(row)
    else:
        print("\n(No tables found in this specific dummy PDF)")

print("\n" + "-" * 50)
print("METHOD 3: Unstructured (Industry Standard for Enterprise Docs)")
print("We won't run it here as it requires heavy system dependencies (like Tesseract OCR for images),")
print("but it is the best tool when dealing with PDFs that contain mixed text, images, and weird layouts.")
print("Usage: loader = UnstructuredPDFLoader(PDF_PATH, strategy='hi_res')")
print("-" * 50)

print("\nSummary: For simple text, use PyPDF. For financial reports with tables, use pdfplumber. For scanned documents or messy enterprise PDFs, use Unstructured.")
