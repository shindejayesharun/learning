class Employee:
    def __new__(cls,name):
        print("creating instance of class Employee")
        return super().__new__(cls)

    def __init__(self,name):
        self.name = name

e = Employee("John Doe")
print(e.name)

