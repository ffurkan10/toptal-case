
const Button = ({handleClick, text} : {handleClick: () => void, text: string}) => {
  return (
    <button onClick={handleClick} className='w-[150px] bg-primary text-white py-2 px-4 rounded hover:bg-blue-600 cursor-pointer'>{text}</button>
  )
}

export default Button