import '../style.css'

interface OrdenProps {
  totalOrden: number;
  label: string
}

function TotalOrdenDeliveryToday( { totalOrden, label }: OrdenProps) {
  return (
    <div className="container__Total-Orden-Delivery-Today">
      <p className='text-orden'>
        {label}
      </p>
      <p className='count-orden'>
        {totalOrden}
      </p>
    </div>
  )
}


export default TotalOrdenDeliveryToday