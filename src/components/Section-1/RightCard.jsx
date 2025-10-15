import RightCardContent from "./RightCardContent"

const RightCard = (props) => {
  return (
    <div className='h-full shrink-0 w-85 overflow-hidden rounded-4xl relative'>
      <img className="h-full w-full object-cover" src={props.img} alt="" />
     <RightCardContent tag={props.tag} id={props.id} />
    </div>
  )
}

export default RightCard
