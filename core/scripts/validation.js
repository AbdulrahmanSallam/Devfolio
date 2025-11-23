const form = document.querySelector("#form");
const errorClasses = {
  name: ".nameError",
  email: ".emailError",
  subject: ".subjectError",
  message: ".messageError",
};

const validationConfig = {
  name: {
    minLength: 6,
    errorMessage: "Please enter at least 6 characters",
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMessage: "Please enter a valid email address",
  },
  subject: {
    minLength: 8,
    errorMessage: "Please enter at least 8 characters",
  },
  message: {
    minLength: 6,
    errorMessage: "Please enter at least 6 characters",
  },
};

export class Validation {
  constructor() {
    this.fields = this.initializeFields();
    this.initializeEventListeners();
  }

  initializeFields() {
    return {
      name: {
        input: document.querySelector("#nameInput"),
        error: document.querySelector(errorClasses.name),
        ...validationConfig.name,
      },
      email: {
        input: document.querySelector("#emailInput"),
        error: document.querySelector(errorClasses.email),
        ...validationConfig.email,
      },
      subject: {
        input: document.querySelector("#subjectInput"),
        error: document.querySelector(errorClasses.subject),
        ...validationConfig.subject,
      },
      message: {
        input: document.querySelector("#messageInput"),
        error: document.querySelector(errorClasses.message),
        ...validationConfig.message,
      },
    };
  }

  initializeEventListeners() {
    // Real-time validation on input
    Object.values(this.fields).forEach((field) => {
      field.input.addEventListener("input", () => this.validateField(field));
    });

    // Form submission
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const isValid = this.validateAllFields();
      if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
      }
    });
  }

  validateField(field) {
    const value = field.input.value.trim();
    let isValid = true;

    if (!value) {
      field.error.textContent = `${field.input.name} is required`;
      isValid = false;
    } else if (field.pattern) {
      isValid = field.pattern.test(value);
      field.error.textContent = isValid ? "" : field.errorMessage;
    } else if (field.minLength) {
      isValid = value.length >= field.minLength;
      field.error.textContent = isValid ? "" : field.errorMessage;
    }

    return isValid;
  }

  validateAllFields() {
    return Object.values(this.fields).every((field) => {
        console.log(field);
      const isValid = this.validateField(field);
      if (!isValid) {
        field.input.focus();
      }
      return isValid;
    });
  }
}
