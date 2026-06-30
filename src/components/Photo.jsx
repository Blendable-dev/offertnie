import { useRef } from 'react';

// Circular photo slot. Click to upload -> stored as a base64 data URL on the
// proposal JSON. In static (print) mode it's just a non-interactive circle.
export default function Photo({ src, size, onChange, editable = true }) {
  const inputRef = useRef(null);

  const pick = () => editable && inputRef.current && inputRef.current.click();
  const onFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => onChange(r.result);
    r.readAsDataURL(f);
  };

  return (
    <div
      onClick={pick}
      title={editable ? 'Click to upload a photo' : undefined}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        cursor: editable ? 'pointer' : 'default',
        flexShrink: 0,
        overflow: 'hidden',
        background: src ? '#000' : '#dfe2ec',
        backgroundImage: src ? `url(${src})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#8a90a3',
        fontSize: size * 0.34,
        fontWeight: 600,
      }}
    >
      {src ? null : editable ? '+' : ''}
      {editable && (
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={onFile}
          style={{ display: 'none' }}
        />
      )}
    </div>
  );
}
