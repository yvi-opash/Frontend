import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "../components/Counter";

describe("Counter Component", () => {

  test("renders initial count", () => {
    render(<Counter />);
    expect(screen.getByRole("heading")).toHaveTextContent("0");
  });




  test("increment count", async () => {
    render(<Counter />);

    const incrementBtn = screen.getByText("0 + 1");

    await userEvent.click(incrementBtn);

    expect(screen.getByRole("heading")).toHaveTextContent("1");
  });




  test("decrement count", async () => {
    render(<Counter />);

    const decrementBtn = screen.getByText("0 - 1");

    await userEvent.click(decrementBtn);

    expect(screen.getByRole("heading")).toHaveTextContent("-1");
  });




  test("reset count", async () => {
    render(<Counter />);

    const incrementBtn = screen.getByText("0 + 1");
    await userEvent.click(incrementBtn);
    
    const resetBtn = screen.getByText("0");
    await userEvent.click(resetBtn);

    expect(screen.getByRole("heading")).toHaveTextContent("0");
  });






//   test("typing in input updates text", async () => {
//     render(<Counter />);

//     const input = screen.getByRole("textbox");

//     await userEvent.type(input, "Hello");

//     expect(screen.getByText("Hello")).toBeInTheDocument();
//   });

});
