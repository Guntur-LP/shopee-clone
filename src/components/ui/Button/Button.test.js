import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "./Button";

describe("Button component", () => {
  test("renders label and calls onClick", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Masuk Akun</Button>);

    const btn = screen.getByRole("button", { name: "Masuk Akun" });
    await user.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("disables button when isLoading is true", () => {
    render(<Button isLoading>Menyimpan</Button>);
    const btn = screen.getByRole("button", { name: "Menyimpan" });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
  });
});
