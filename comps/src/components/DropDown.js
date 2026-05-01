import { useState,useEffect,useRef } from "react";
import Panel from "./Panel";
import {GoChevronDown} from "react-icons/go"

function DropDown({options, value, onChange}) {
    const [isOpen, setIsOpen] = useState(false)
    const divElement = useRef();


    // this will toggle the dropdown open and close
    const handleClick = () => {
        setIsOpen(!isOpen)
    }

    
    useEffect(() => {
      const handler = ( event) => {
        if(divElement.current && !divElement.current.contains(event.target)){
          setIsOpen(false)
        }
      }
 
      document.addEventListener("click", handler, true)

      return () => {
        document.removeEventListener("click", handler)
      }
    }, []);

    // this will change the selected option and close the dropdown
    const handleOptionClick = (option) => {
        setIsOpen(false)
        onChange(option)
    }   

    const renderedOptions = options.map((option) =>{
        return (
          <div
            onClick={() => handleOptionClick(option)}
            key={option.value}
            className="hover:bg-sky-100 rounded cursor-pointer p-1"
          >
            {option.label}
          </div>
        )
    })
    
    
    return (
      <div ref={divElement} className="w-48 relative">
        <Panel
          onClick={handleClick}
          className="flex justify-between items-center cursor-pointer"
        >
          {value?.label || "select..."}
          <GoChevronDown className="text-lg" />
        </Panel>
        {isOpen && <Panel className="absolute top-full">{renderedOptions}</Panel>}
      </div>
    )
}

export default DropDown;