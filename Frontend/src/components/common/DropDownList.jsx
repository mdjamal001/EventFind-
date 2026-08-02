import { useState } from "react";
import Select from "react-dropdown-select";

const acData = (values, ret) => {
  let sData = [];
  for (const data of values) {
    sData.push(data.label);
  }
  ret(sData);
};

const DropDownList = ({ options, placeHolder, ret }) => {
  const [values, setValues] = useState([]);

  return (
    <div className="w-full relative">
      <Select
        options={options}
        multi
        placeholder={placeHolder}
        style={{
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "6px 12px",
          backgroundColor: "#f8fafc",
          fontSize: "14px",
          fontWeight: "600",
          color: "#1e293b",
          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.03)",
          minHeight: "42px",
        }}
        dropdownStyle={{
          borderRadius: "16px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
          padding: "6px",
          backgroundColor: "#ffffff",
          zIndex: 9999,
        }}
        values={values}
        onChange={(val) => {
          setValues(val);
          acData(val, ret);
        }}
        portal={document.body}
        itemRenderer={({ item, methods, state }) => {
          const isSelected = state.values.some((v) => v.value === item.value);
          return (
            <div
              className={`px-3 py-2 my-0.5 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                isSelected
                  ? "bg-violet-600 text-white shadow-sm"
                  : "text-slate-700 hover:bg-slate-100 hover:text-violet-600"
              }`}
              onClick={() => methods.addItem(item)}
            >
              <span>{item.label}</span>
              {isSelected && <span className="text-xs">✓</span>}
            </div>
          );
        }}
      />
    </div>
  );
};

export default DropDownList;
