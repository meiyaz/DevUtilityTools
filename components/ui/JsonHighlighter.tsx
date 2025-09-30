import styles from '../../styles/JsonHighlighter.module.css';

interface JsonHighlighterProps {
  json: object;
}

export default function JsonHighlighter({ json }: JsonHighlighterProps) {
  const highlight = (data: any) => {
    if (typeof data === 'string') {
      return <span className={styles.string}>"{data}"</span>;
    }
    if (typeof data === 'number') {
      return <span className={styles.number}>{data}</span>;
    }
    if (typeof data === 'boolean') {
      return <span className={styles.boolean}>{String(data)}</span>;
    }
    if (data === null) {
      return <span className={styles.nullValue}>null</span>;
    }
    if (Array.isArray(data)) {
      return (
        <>
          [<br />
          <div style={{ paddingLeft: '1rem' }}>
            {data.map((item, index) => (
              <div key={index}>
                {highlight(item)}
                {index < data.length - 1 ? ',' : ''}
                <br />
              </div>
            ))}
          </div>
          ]
        </>
      );
    }
    if (typeof data === 'object') {
      return (
        <>
          {'{'}<br />
          <div style={{ paddingLeft: '1rem' }}>
            {Object.keys(data).map((key, index) => (
              <div key={key}>
                <span className={styles.key}>"{key}": </span>
                {highlight(data[key])}
                {index < Object.keys(data).length - 1 ? ',' : ''}
                <br />
              </div>
            ))}
          </div>
          {'}'}
        </>
      );
    }
    return String(data);
  };

  return <pre className={styles.pre}>{highlight(json)}</pre>;
}
