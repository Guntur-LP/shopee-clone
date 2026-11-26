import { render, screen } from "@testing-library/react";
import FormField from "./FormField";
import { Input } from "@/components/ui";

describe("FormField component", () => {
  test("renders label, input, and error message beneath the field", () => {
    render(
      <FormField id="email" label="Email" required error="Format email tidak valid.">
        <Input id="email" hasError />
      </FormField>
    );

    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Format email tidak valid.");
  });
});
