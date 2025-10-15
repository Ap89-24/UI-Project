
const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between'>
      <h2 className="bg-white text-black h-12 w-12 rounded-full flex justify-center items-center font-semibold text-2xl">{props.id+1}</h2>
      <div>
        <p className="mb-6 text-shadow-2xs text-xl text-white font-medium leading-normal">Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste inventore ea deserunt sit tenetur illum!</p>
        <div className="flex justify-between">
          <button className="bg-blue-500 text-white px-7 py-2 rounded-full font-semibold">{props.tag}</button>
          <button className="bg-blue-500 text-white px-5 py-2 rounded-full font-semibold cursor-pointer"><i class="ri-arrow-right-line"></i></button>
        </div>
      </div>
    </div>
  )
}

export default RightCardContent
