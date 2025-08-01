
import React, { useState,useRef,useEffect } from "react";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
export default function PhoneNumberInput({
    name,
    country_name,
    value,
    country_value,
    className,
    autoComplete,
    placeholder,
    country_name_placeHolder,
    required,
    isFocused,
    handleChange,
    error,
    options = [],
  }) {
    const input = useRef();
  
    useEffect(() => {
        if (isFocused) {
            input.current.focus();
        }
    }, []);
  
    return (
        <div className="flex flex-col items-start">
            <div className="mt-1 relative rounded-md shadow-sm w-full flex justify-between">
                <select
                    name={country_name}
                    value={country_value}
                    id={country_name}
                    className={
                        `shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 px-4 rounded-full ${
                            error && "border-red-300"
                        } ` + className
                    }
                    ref={input}
                    required={required}
                    onChange={(e) => handleChange(e)}
                >
                    {options.map((item) => (
                        <option
                            key={item.id ?? item.value}
                            value={item.id || item.value}
                        >
                            {item.name || item.label}
                        </option>
                    ))}
                </select>
                {error && (
                    <div className="mt-1 ml-4 text-red-600 text-sm">
                        {error}
                    </div>
                )}
  
                <input
                    type={"text"}
                    name={name}
                    value={value}
                    className={
                        `shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 px-4 rounded-full ${
                            error && "border-red-300"
                        } ` + className
                    }
                    ref={input}
                    autoComplete={autoComplete}
                    required={required}
                    placeholder={placeholder}
                    onChange={(e) => handleChange(e)}
                />
            </div>
            {error && (
                <div className="mt-1 ml-4 text-red-600 text-sm">{error}</div>
            )}
        </div>
    );
  }