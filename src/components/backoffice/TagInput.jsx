import { useState, useEffect } from "react";

const TagInput = ({ value = [], onChange, onFieldChange, fieldName }) => {
  const [tags, setTags] = useState(value);

  useEffect(() => {
    setTags(value);
  }, [value]);

  const addTag = (tag) => {
    if (tag && !tags.includes(tag)) {
      const updatedTags = [...tags, tag];
      setTags(updatedTags);
      onChange(updatedTags); // Update the parent form state
      onFieldChange && onFieldChange(fieldName, updatedTags); // Notify parent about the field change
    }
  };

  const removeTag = (indexToRemove) => {
    const updatedTags = tags.filter((_, index) => index !== indexToRemove);
    setTags(updatedTags);
    onChange(updatedTags); // Update the parent form state
    onFieldChange && onFieldChange(fieldName, updatedTags); // Notify parent about the field change
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const newTag = e.target.value.trim();
      if (newTag) {
        addTag(newTag);
        e.target.value = ""; // Clear the input field
      }
    } else if (e.key === "Backspace" && !e.target.value) {
      removeTag(tags.length - 1); // Remove the last tag if input is empty
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border border-gray-200 rounded p-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="flex items-center space-x-1 bg-blue-500 text-white px-2 py-1 rounded"
          >
            <span>{tag}</span>
            <button
              type="button"
              onClick={() => removeTag(index)}
              className="hover:text-red-400"
              aria-label={`Remove ${tag}`}
            >
              &times;
            </button>
          </span>
        ))}
        <input
          type="text"
          placeholder="Add a tag"
          className="flex-grow p-2 outline-none border-none"
          onKeyDown={handleKeyDown}
        />
      </div>
      <small className="text-gray-500 dark:text-white">Press Enter to add tags.</small>
    </div>
  );
};

export default TagInput;
