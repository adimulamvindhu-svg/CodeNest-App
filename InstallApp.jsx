import React, { useEffect, useState } from 'react';

export default function InstallApp() {
  const [prompt, setPrompt] = useState(null);
  useEffect(() => {
    if (!import.meta.env.PROD) return;
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    const onPrompt = event => { event.preventDefault(); setPrompt(event); };
    const onInstalled = () => setPrompt(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);
  if (!prompt) return null;
  const install = async () => {
    await prompt.prompt();
    await prompt.userChoice;
    setPrompt(null);
  };
  return <button type="button" onClick={install} style={{
    position: 'fixed', bottom: 18, right: 18, zIndex: 1000, border: '1px solid #9c83ff',
    borderRadius: 12, padding: '12px 18px', background: '#30205c', color: '#fff',
    font: '600 14px system-ui', cursor: 'pointer', boxShadow: '0 4px 20px #0005'
  }}>Install CodeNest</button>;
}
