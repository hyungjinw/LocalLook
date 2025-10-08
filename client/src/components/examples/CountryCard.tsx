import CountryCard from '../CountryCard';

export default function CountryCardExample() {
  return (
    <div className="p-8 max-w-md">
      <CountryCard
        country="일본"
        city="도쿄"
        flag="🇯🇵"
        temperature={23}
        condition="맑음"
        onClick={() => console.log('Japan clicked')}
      />
    </div>
  );
}
