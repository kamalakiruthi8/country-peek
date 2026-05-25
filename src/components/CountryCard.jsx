import { Link } from 'react-router-dom'

function CountryCard({ country }) {
  return (
    <Link
      to={`/country/${country.cca3}`}
      className="country-card"
    >
      <img
        src={country.flags.svg}
        alt={country.name.common}
      />

      <div className="country-card__content">
        <h2>{country.name.common}</h2>

        <p>
          <strong>Population:</strong>{' '}
          {country.population.toLocaleString()}
        </p>

        <p>
          <strong>Region:</strong>{' '}
          {country.region}
        </p>

        <p>
          <strong>Capital:</strong>{' '}
          {country.capital?.[0]}
        </p>
      </div>
    </Link>
  )
}

export default CountryCard