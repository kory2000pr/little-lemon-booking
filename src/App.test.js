import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Little Lemon header", () => {
    render(<App />);
    const heading = screen.getByText(/Little Lemon Restaurant/i);
    expect(heading).toBeInTheDocument();
});
