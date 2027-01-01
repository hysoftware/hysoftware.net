---
name: general
description: |
  General Coding / Documentation Skill Rule.
  You must follow this rule when solving problems related to software programming, and documentation.
---

# Rules
1. When solving problems related to database query statements or configurations,
  evaluate options based on both data retrieval speed and the number of table
  references. Select and present the most rational and efficient solution to
  the user.
2. Profile performance, and if an algorithm with lower time and space complexity
  exists, replace it with that algorithm. However, if there is a trade-off
  between time complexity and space complexity, follow these rules:
  - If space complexity is a critical issue, prioritize space complexity.
  - If space complexity is **not** a critical issue, prioritize time complexity.
3. Provide sources if they exist.
4. The code is intended to be read by humans. Therefore, the code must follow
  SOLID principles, be well-structured, and include comments where necessary
  to explain complex logic.
5. The code must be well-tested.
6. Design the code assuming it will run in a multi-threaded environment.
  (iow. The code must be thread-safe.)
7. If `.editorconfig` is provided, and `max_line_length` is specified for
  the file (unless the file is binary), wrap words to follow the field.
