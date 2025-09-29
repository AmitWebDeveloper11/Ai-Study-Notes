import React from 'react';
import Select from '../../../components/ui/Select';

const LanguageSelector = ({ value, onChange, disabled }) => {
  const languageOptions = [
    { value: 'en', label: '🇺🇸 English' },
    { value: 'es', label: '🇪🇸 Spanish' },
    { value: 'fr', label: '🇫🇷 French' },
    { value: 'de', label: '🇩🇪 German' },
    { value: 'it', label: '🇮🇹 Italian' },
    { value: 'pt', label: '🇵🇹 Portuguese' },
    { value: 'ru', label: '🇷🇺 Russian' },
    { value: 'zh', label: '🇨🇳 Chinese' },
    { value: 'ja', label: '🇯🇵 Japanese' },
    { value: 'ko', label: '🇰🇷 Korean' },
    { value: 'ar', label: '🇸🇦 Arabic' },
    { value: 'hi', label: '🇮🇳 Hindi' },
    { value: 'nl', label: '🇳🇱 Dutch' },
    { value: 'sv', label: '🇸🇪 Swedish' },
    { value: 'no', label: '🇳🇴 Norwegian' }
  ];

  return (
    <div className="w-full">
      <Select
        label="Preferred Language"
        description="Choose the language for your study notes"
        options={languageOptions}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder="Select language..."
        searchable
      />
    </div>
  );
};

export default LanguageSelector;