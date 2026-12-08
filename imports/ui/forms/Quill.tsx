import { Meteor } from 'meteor/meteor';
import React, { useCallback, useEffect, useRef, useState } from 'react';
// @ts-ignore
import loadable from '@loadable/component';

import {
  editorFormats,
  editorModules,
  sizeOptions,
} from '../utils/constants/quillConfig';

if (Meteor.isClient) {
  import('react-quill-new/dist/quill.snow.css');
}

const ReactQuill = loadable(async () => {
  const mod = await import('react-quill-new');
  const Quill = (mod.default as any).Quill ?? (await import('quill')).default;

  const SizeStyle = Quill.import('attributors/style/size');
  SizeStyle.whitelist = sizeOptions.map((o) => o.value);
  Quill.register(SizeStyle, true);

  return mod;
});

export interface QuillEditorProps {
  className?: string;
  value?: string | null;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export default function QuillEditor(props: QuillEditorProps) {
  const [focused, setFocused] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<any>(null);

  const changePickerValues = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll(
      '.ql-picker.ql-size .ql-picker-item'
    );

    items.forEach((item) => {
      const dataValue = item.getAttribute('data-value') || '16px';
      const option = sizeOptions.find((o) => o.value === dataValue);

      if (option) {
        item.textContent = option.label;
      }
    });
  }, []);

  const changePickerLabel = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const labels = container.querySelectorAll(
      '.ql-picker.ql-size .ql-picker-label'
    );

    labels.forEach((item) => {
      const dataValue = item.getAttribute('data-value') || '16px';
      const option = sizeOptions.find((o) => o.value === dataValue);

      if (option) {
        item.textContent = option.label;
      }
    });
  }, []);

  useEffect(() => {
    if (!initialized) return;

    changePickerValues();
    changePickerLabel();
  }, [initialized, changePickerValues, changePickerLabel]);

  useEffect(() => {
    changePickerLabel();
  }, [props.value, changePickerLabel]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const toolbar = container.querySelector('.ql-toolbar');
    if (!toolbar) return;

    const handleMouseDown = (event: Event) => {
      event.preventDefault();
    };

    toolbar.addEventListener('mousedown', handleMouseDown);

    return () => {
      toolbar.removeEventListener('mousedown', handleMouseDown);
    };
  }, [initialized]);

  const handleQuillInit = useCallback((quill: any) => {
    if (!quill) {
      quillRef.current = null;
      return;
    }

    const quillInstance = quill.getEditor();

    if (!quillInstance || quillRef.current === quillInstance) return;

    quillRef.current = quillInstance;

    try {
      const Delta = quillInstance.constructor.import('delta');

      quillInstance.clipboard.addMatcher(
        Node.ELEMENT_NODE,
        (_node: any, delta: any) => {
          return new Delta(
            delta.ops.map((op: any) => {
              if (typeof op.insert !== 'string') return op;

              return { insert: op.insert };
            })
          );
        }
      );

      setInitialized(true);
    } catch (error) {
      console.error('Error configuring Quill:', error);
    }
  }, []);

  const quillContainer = [
    'text-container',
    'quill-megacontainer',
    focused && 'is-focused',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={containerRef} className={quillContainer}>
      <ReactQuill
        ref={handleQuillInit}
        formats={editorFormats}
        modules={editorModules}
        {...props}
        onChangeSelection={changePickerLabel}
        onKeyDown={changePickerLabel}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </div>
  );
}
