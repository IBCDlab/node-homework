const { userSchema } = require("../validation/userSchema");
const { taskSchema, patchTaskSchema } = require("../validation/taskSchema");

describe("user object validation tests", () => {
  it("1. doesn't permit a trivial password", () => {
    const { error } = userSchema.validate(
      {
        name: "Bob",
        email: "bob@sample.com",
        password: "password",
      },
      { abortEarly: false },
    );

    // expect() statement needed here
    expect(
      error.details.find((detail) => detail.context.key == "password"),
    ).toBeDefined();
  });

  it("2. requires an email", () => {
    const { error } = userSchema.validate(
      { name: "Bob", password: "StrongPassword123!" },
      { abortEarly: false },
    );

    expect(
      error.details.find((detail) => detail.context.key == "email"),
    ).toBeDefined();
  });

  it("3. doesn't accept an invalid email", () => {
    const { error } = userSchema.validate(
      {
        name: "Bob",
        email: "bob@sample",
        password: "StrongPassword123!",
      },
      { abortEarly: false },
    );

    expect(
      error.details.find((detail) => detail.context.key == "email"),
    ).toBeDefined();
  });

  it("4. requires a password", () => {
    const { error } = userSchema.validate(
      { name: "Bob", email: "bob@sample.com" },
      { abortEarly: false },
    );
    expect(
      error.details.find((detail) => detail.context.key == "password"),
    ).toBeDefined();
  });

  it("5. requires a name", () => {
    const { error } = userSchema.validate(
      { password: "StrongPassword123!", email: "bob@sample.com" },
      { abortEarly: false },
    );

    expect(
      error.details.find((detail) => detail.context.key == "name"),
    ).toBeDefined();
  });

  it("6. requires a valid name length", () => {
    const { error } = userSchema.validate(
      { name: "Bo", password: "StrongPassword123!", email: "bob@sample.com" },
      { abortEarly: false },
    );

    expect(
      error.details.find((detail) => detail.context.key == "name"),
    ).toBeDefined();
  });

  it("7. accepts a valid user object", () => {
    const { error } = userSchema.validate(
      { name: "Bob", password: "StrongPassword123!", email: "bob@sample.com" },
      { abortEarly: false },
    );

    expect(error).toBeFalsy();
  });
});

describe("task object validation tests", () => {
  it("8. requires a title", () => {
    const { error } = taskSchema.validate(
      { isCompleted: false },
      { abortEarly: false },
    );

    expect(
      error.details.find((detail) => detail.context.key == "title"),
    ).toBeDefined();
  });
  it("9. requires a valid isCompleted value", () => {
    const { error } = taskSchema.validate(
      {
        title: "Wash dishes",
        isCompleted: "Hello",
      },
      { abortEarly: false },
    );

    expect(
      error.details.find((detail) => detail.context.key == "isCompleted"),
    ).toBeDefined();
  });

  it("10. defaults isCompleted to false", () => {
    const { value } = taskSchema.validate(
      { title: "Wash dishes" },
      { abortEarly: false },
    );

    expect(value.isCompleted).toBe(false);
  });

  it("11. preserves isCompleted true", () => {
    const { value } = taskSchema.validate(
      { title: "Wash dishes", isCompleted: true },
      { abortEarly: false },
    );

    expect(value.isCompleted).toBe(true);
  });
});

describe("patch task object validation tests", () => {
  it("12. does not require title", () => {
    const { error } = patchTaskSchema.validate(
      { isCompleted: true },
      { abortEarly: false },
    );

    expect(error).toBeFalsy();
  });

  it("13. leaves isCompleted undefined", () => {
    const { value } = patchTaskSchema.validate(
      { title: "Wash dishes" },
      { abortEarly: false },
    );

    expect(value.isCompleted).toBeUndefined();
  });
});
