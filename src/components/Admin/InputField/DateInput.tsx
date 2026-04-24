import { useState } from "react";
import DatePicker from "react-datepicker";
import { AiOutlineCalendar } from "react-icons/ai";
import "react-datepicker/dist/react-datepicker.css";

export default function DateInput({ onChange }) {
  const [date, setDate] = useState<Date | null>(null);
  const [open, setOpen] = useState(false);

  const handleDateChange = (d) => {
    setDate(d);
    setOpen(false);
    if (onChange) {
      const localDate = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
        .toISOString()
        .split("T")[0];
      onChange(localDate);
    }
  };

  const handleReset = () => {
    setDate(null);
    onChange?.("");
    setOpen(false);
  };

  return (
    <>
      <div
        className="relative w-fit cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <input
          readOnly
          value={date ? date.toLocaleDateString("en-GB") : ""}
          placeholder="dd/mm/yyyy"
          className="w-auto md:w-[150px] text-black text-sm md:text-base font-roboto p-2 rounded-lg shadow-sm outline-none bg-white cursor-pointer"
        />
        <AiOutlineCalendar className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
      </div>

      {open && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/40 z-50"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white p-4 rounded-lg shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <DatePicker
              inline
              selected={date}
              onChange={handleDateChange}
              dateFormat="dd/MM/yyyy"
            />

            <div className="flex justify-end gap-2 mt-3">
              <button
                className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 text-sm"
                onClick={handleReset}
              >
                Reset
              </button>
              <button
                className="px-3 py-1.5 bg-black text-white rounded-lg hover:opacity-90 text-sm"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
