import * as Select from "@radix-ui/react-select";
import { ChevronDown, Check } from "lucide-react";

export default function CustomSelect({ value, onChange, options }) {
  return (
    <Select.Root value={value} onValueChange={onChange}>
      {/* Trigger */}
      <Select.Trigger
        className="group flex items-center justify-between gap-3 rounded-full
        bg-neutral-950/10 backdrop-blur-lg ring-1 ring-white/20
        hover:ring-white/50 focus:outline-none focus:ring-white/50
        transition-all duration-300 px-4 py-2 text-sm text-white hover:shadow-md md:hover:shadow-lg hover:shadow-white/50 cursor-pointer"
      >
        <Select.Value />

        <Select.Icon>
          <ChevronDown
            size={16}
            className="text-white/50 transition-transform duration-300 group-data-[state=open]:rotate-180"
          />
        </Select.Icon>
      </Select.Trigger>

      {/* Dropdown */}
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={8}
          className="z-50 min-w-[var(--radix-select-trigger-width)]
          overflow-hidden rounded-2xl bg-neutral-950/20 backdrop-blur-lg
          ring-1 ring-white/20 shadow-xl shadow-black/30
          data-[state=open]:animate-select-in
          data-[state=closed]:animate-select-out"
        >
          <Select.Viewport className="p-1.5">
            {options.map((item) => (
              <Select.Item
                key={item.value}
                value={item.value}
                className="relative flex items-center justify-between
                rounded-xl px-3 py-2.5 my-1 text-sm text-white/70
                cursor-pointer outline-none transition-all duration-200
                hover:bg-white/10 hover:text-white
                focus:bg-white/10 focus:text-white
                data-[state=checked]:bg-white/10
                data-[state=checked]:text-white"
              >
                <Select.ItemText>{item.option}</Select.ItemText>

                <Select.ItemIndicator>
                  <Check size={16} className="text-white" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
