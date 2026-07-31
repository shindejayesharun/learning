import math

def factorial_math(n):
    return math.factorial(n)

def factorial_loop(n):
    result = 1
    for i in range(1,n+1,1):
        result = result * i
    return result

def factorial_recusrsive(n):
    if n == 1:
        return 1
    else:
        return n *  factorial_recusrsive(n-1)

def factorial_generator(n):
    result = 1
    for i in range(1,n+1,1):
        result = result * i
        yield result


n = 5
#factorial = factorial_math(n)
#factorial = factorial_loop(n)
# factorial = factorial_recusrsive(n)
factorial = list(factorial_generator(n))[-1]
print(factorial)