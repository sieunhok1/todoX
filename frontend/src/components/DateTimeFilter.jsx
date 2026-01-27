"use client";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { options } from "../lib/data.js";
import { useState } from "react";

const DateTimeFilter = ({ dateQuery, setDateQuery }) => {
  return (
    <Combobox
      items={options}
      value={options.find((opt) => opt.value === dateQuery)}
      onValueChange={(item) => setDateQuery(item.value)}
      itemToString={(item) => item?.label ?? ""}
    >
      <ComboboxInput placeholder="Select a framework" className="bg-white" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
};

export default DateTimeFilter;
