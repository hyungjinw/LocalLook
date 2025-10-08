import ClothingPhotoCard from '../ClothingPhotoCard';

export default function ClothingPhotoCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ClothingPhotoCard
        id="1"
        imageUrl=""
        country="일본"
        city="도쿄"
        temperature={23}
        likes={142}
        comments={8}
        username="traveler_tokyo"
      />
    </div>
  );
}
