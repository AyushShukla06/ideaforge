import { useState, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { cn } from './Button';

interface MultiTagInputProps {
    label?: string;
    placeholder?: string;
    tags: string[];
    onChange: (tags: string[]) => void;
    className?: string;
}

export function MultiTagInput({ label, placeholder, tags, onChange, className }: MultiTagInputProps) {
    const [inputValue, setInputValue] = useState('');

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const newTag = inputValue.trim().replace(',', '');
            if (newTag && !tags.includes(newTag)) {
                onChange([...tags, newTag]);
            }
            setInputValue('');
        } else if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
            onChange(tags.slice(0, -1));
        }
    };

    const removeTag = (tagToRemove: string) => {
        onChange(tags.filter(tag => tag !== tagToRemove));
    };

    return (
        <div className={cn("flex flex-col gap-1.5 w-full", className)}>
            {label && <label className="text-sm font-medium text-text-primary">{label}</label>}
            <div className="flex flex-wrap items-center gap-2 min-h-10 w-full rounded-md border border-border bg-surface px-3 py-2 focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-colors">
                {tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 bg-primary/20 text-primary px-2 py-0.5 rounded-md text-sm">
                        {tag}
                        <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="hover:bg-primary/30 rounded-full p-0.5 transition-colors"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </span>
                ))}
                <input
                    type="text"
                    className="flex-1 bg-transparent min-w-[120px] text-sm text-text-primary placeholder:text-text-secondary focus:outline-none"
                    placeholder={tags.length === 0 ? placeholder : ''}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
            </div>
        </div>
    );
}
