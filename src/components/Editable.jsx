import { useRef, useEffect } from 'react';

// Inline rich-text field. In editable mode it's a contentEditable that commits
// on blur; in static mode (print) it renders the HTML read-only.
export default function Editable({
  html,
  onChange,
  onFocusField,
  tag = 'div',
  placeholder = '',
  style,
  editable = true,
}) {
  const ref = useRef(null);
  const focused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (el && !focused.current && el.innerHTML !== (html || '')) {
      el.innerHTML = html || '';
    }
  });

  const Tag = tag;

  if (!editable) {
    return (
      <Tag className="rt" style={style} dangerouslySetInnerHTML={{ __html: html || '' }} />
    );
  }

  return (
    <Tag
      ref={ref}
      contentEditable
      spellCheck={false}
      suppressContentEditableWarning
      data-ph={placeholder}
      className="edt"
      style={style}
      onFocus={() => {
        focused.current = true;
        if (onFocusField) onFocusField();
      }}
      onBlur={(e) => {
        focused.current = false;
        onChange(e.currentTarget.innerHTML);
      }}
    />
  );
}
