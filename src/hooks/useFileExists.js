import { useEffect, useState } from 'react';

/**
 * Comprueba si un archivo existe (por ejemplo el CV) antes de mostrar su enlace.
 * `expectedType` evita falsos positivos si el servidor devuelve una página HTML.
 */
export function useFileExists(url, expectedType) {
  const [exists, setExists] = useState(false);

  useEffect(() => {
    if (!url) return undefined;
    const controller = new AbortController();

    fetch(url, { method: 'HEAD', signal: controller.signal })
      .then((response) => {
        const type = response.headers.get('content-type') ?? '';
        setExists(response.ok && (!expectedType || type.includes(expectedType)));
      })
      .catch(() => setExists(false));

    return () => controller.abort();
  }, [url, expectedType]);

  return exists;
}
