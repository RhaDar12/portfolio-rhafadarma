export default function LogoLoop({ items, duration = 38, reverse = false }) {
  const isi = items.concat(items);
  return (
    <div className="logo-loop" style={{ '--durasi': duration + 's' }}>
      <ul className={'logo-track' + (reverse ? ' is-reverse' : '')}>
        {isi.map((item, i) => (
          <li key={i} className="logo-item" aria-hidden={i >= items.length}>
            <span className="logo-tile"><img src={item.src} alt={i < items.length ? item.name : ''} loading="lazy" /></span>
            <span className="logo-name">{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
