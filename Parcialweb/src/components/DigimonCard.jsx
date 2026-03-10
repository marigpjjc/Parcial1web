
const DigimonCard = ({ name, image, onDelete}) => {
return (

    <div>
      <img src={image} alt={name}/>
      <h3>{name}</h3>
      <button onClick={onDelete}>Eliminar</button>
    </div>
  );
};

export default DigimonCard;