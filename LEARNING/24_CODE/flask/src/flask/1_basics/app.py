from flask import Flask, request, render_template

app = Flask(__name__)

@app.route("/",methods=['GET'])
def index():
    return f"Hello User111"

@app.route("/products/<string:product_id>",methods=['GET'])
def product(product_id):
    return f"product {product_id}"
    # print(request.name)
    # return f"product is {name}"

# if '__name__' == "__Main__":
#     app.run(debug=True)