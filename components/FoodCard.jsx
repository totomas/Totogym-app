export default function FoodCard({item}) {
  return (
    <div className="card food-item">
      <img src={item.image || '/placeholder.png'} alt={item.food_name} style={{width:72,height:72,objectFit:'cover',borderRadius:8}} />
      <div>
        <div style={{fontWeight:700}}>{item.food_name || 'Comida'}</div>
        <div className="small">{item.kcal_estimate} kcal • confianza {Math.round((item.confidence||0)*100)}%</div>
        <div className="small">{new Date(item.created_at).toLocaleString()}</div>
      </div>
    </div>
  )
}
