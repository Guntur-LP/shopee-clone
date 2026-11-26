import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuantitySelector from "./QuantitySelector";

describe("QuantitySelector component", () => {
  test("triggers increment and decrement callbacks", async () => {
    const user = userEvent.setup();
    const onIncrement = jest.fn();
    const onDecrement = jest.fn();

    render(
      <QuantitySelector
        value={2}
        min={0}
        max={5}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />
    );

    await user.click(screen.getByRole("button", { name: "Tambah jumlah" }));
    await user.click(screen.getByRole("button", { name: "Kurangi jumlah" }));

    expect(onIncrement).toHaveBeenCalledTimes(1);
    expect(onDecrement).toHaveBeenCalledTimes(1);
  });

  test("disables increment button when value reaches max stock", () => {
    render(<QuantitySelector value={5} max={5} />);
    expect(screen.getByRole("button", { name: "Tambah jumlah" })).toBeDisabled();
  });
});
