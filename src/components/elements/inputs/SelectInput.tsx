import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { type AppDispatch, type RootState } from '../../../store/Store'
import type { User } from '../../../features/users/types'
import { setActiveSelect } from '../../../features/layout/layoutSlice'

type Props = {
  data: User | null
  setData: (user: User | null) => void
  name: string
  width?: string
  labelText: string
  initialOptions: User[]
}

const SelectInput = ({ data, setData, name, width, labelText, initialOptions }: Props) => {
  const dispatch = useDispatch<AppDispatch>()
  const { activeSelect } = useSelector((state: RootState) => state.layout)

  const [searchText, setSearchText] = useState('')
  const [options, setOptions] = useState<User[]>([])

  useEffect(() => {
    setOptions(initialOptions)
  }, [initialOptions])

  useEffect(() => {
    setSearchText(data?.name ?? '')
  }, [data])

  const handleOptionClick = (item: User) => {
    dispatch(setActiveSelect(''))
    setData(item)           
    setSearchText(item.name) 
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value
    setSearchText(searchValue)

    const filteredOptions = initialOptions.filter(option =>
      option.name.toLowerCase().startsWith(searchValue.toLowerCase())
    )
    setOptions(filteredOptions)
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex flex-col gap-2 relative"
      style={{ width: width || '100%' }}
    >
      <label htmlFor={name} className="text-sm font-medium mr-2">
        {labelText}
      </label>

      <input
        type="text"
        name={name}
        value={searchText}  
        onChange={handleSearch}
        onClick={() =>
          dispatch(setActiveSelect(activeSelect && activeSelect === name ? '' : name))
        }
        className="w-full border border-light rounded-lg p-2 w-1/3 focus:outline-none"
      />

      {activeSelect === name && (
        <div className="absolute top-full left-0 right-0 bg-white border border-light rounded-lg shadow-lg z-10 max-h-40 overflow-y-auto">
          {options.map((item) => (
            <div
              key={item.id}
              className="w-full py-2 px-4 text-sm font-medium text-dark cursor-pointer hover:bg-background"
              onClick={() => handleOptionClick(item)}
            >
              {item.name}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SelectInput
