
import RightCard from './RightCard'

const Page1Right = (props) => {
  return (
    <div id='right' className='h-full w-7/12 flex flex-nowrap overflow-x-auto p-4 gap-6'>
       {props.users.map(function(elem,idx){
        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} />
       })}
    </div>
  )
}

export default Page1Right
