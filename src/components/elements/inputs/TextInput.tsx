import React from 'react'

const TextInput = ({data, setData, name, width, labelText} : {data: string, setData: (e: React.ChangeEvent<HTMLInputElement>) => void, name: string, width?: string, labelText: string}) => {
  return (
    <div onClick={(e) => e.stopPropagation()} className="flex flex-col gap-2" style={{width: width || '100%'}}>
      <label htmlFor={name} className="text-sm font-medium mr-2">{labelText}</label>
      <input
        type="text"
        name={name}
        value={data}
        onChange={setData}
        className="w-full border border-light rounded-lg p-2 w-1/3 focus:outline-none"
      />
    </div>
  )
}

export default TextInput