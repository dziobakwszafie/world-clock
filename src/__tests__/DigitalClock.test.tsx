import { DigitalClock } from "../components/DigitalClock";
import type { TimezoneInfo } from "../types";
import { renderWithTheme } from "./setup";
import { screen } from "@testing-library/react";

const mockInfo: TimezoneInfo = {
  timezone: "",
  offset: 0,
  label: "UTC+0",
  time: { hours: 9, minutes: 3, seconds: 7 },
  date: "Mon, 28 Apr 2025",
};

describe("DigitalClock", () => {
  it("renders zero-padded time", () => {
    renderWithTheme(<DigitalClock info={mockInfo} />);
    expect(screen.getByText("09:03:07")).toBeInTheDocument();
  });
});
