"""Unified code quality, formatting, linting, type-checking, and test runner."""

import subprocess
import sys


def run_step(step_name: str, cmd: list[str]) -> bool:
    print(f"\n{'=' * 60}")
    print(f"  RUNNING: {step_name}")
    print(f"  COMMAND: {' '.join(cmd)}")
    print(f"{'=' * 60}")
    result = subprocess.run(cmd, check=False)
    if result.returncode == 0:
        print(f"--> [SUCCESS] {step_name} passed!")
        return True
    else:
        print(f"--> [FAILED] {step_name} returned exit code {result.returncode}")
        return False


def main() -> None:
    steps = [
        ("Ruff Linter", ["uv", "run", "ruff", "check", "--fix", "."]),
        ("Ruff Formatter", ["uv", "run", "ruff", "format", "."]),
        ("Mypy Type Checking", ["uv", "run", "mypy", "app", "main.py"]),
        ("Pylint Code Quality", ["uv", "run", "pylint", "app", "main.py"]),
        ("Pytest Automated Tests", ["uv", "run", "pytest"]),
    ]

    failed = []
    for name, cmd in steps:
        success = run_step(name, cmd)
        if not success:
            failed.append(name)

    print("\n" + "=" * 60)
    print("                 FINAL SUMMARY REPORT")
    print("=" * 60)
    if not failed:
        print("  ALL 5 CODE QUALITY & TESTING CHECKS PASSED PERFECTLY! 🚀")
        print("=" * 60 + "\n")
        sys.exit(0)
    else:
        print(f"  FAILED CHECKS ({len(failed)}): {', '.join(failed)} ❌")
        print("=" * 60 + "\n")
        sys.exit(1)


if __name__ == "__main__":
    main()
