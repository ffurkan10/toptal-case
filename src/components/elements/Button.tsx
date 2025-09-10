
const Button = ({handleClick, text, width} : {handleClick: () => void, text: string, width?: string}) => {
  return (
    <button onClick={handleClick} className={`${width ? width : 'w-[150px]'} bg-primary text-white py-2 px-4 rounded hover:bg-blue-600 cursor-pointer`}>{text}</button>
  )
}

export default Button