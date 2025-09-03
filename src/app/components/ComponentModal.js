// app/components/ComponentModal.js
"use client";

import { useEffect, useState } from "react";
import {
  XMarkIcon,
  ClipboardIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";

export default function ComponentModal({ component, onClose }) {
  const [activeTab, setActiveTab] = useState("preview");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(component.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {component.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              {component.description}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <XMarkIcon className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab("preview")}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === "preview"
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-600 dark:text-gray-300 hover:text-purple-600"
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === "code"
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-600 dark:text-gray-300 hover:text-purple-600"
            }`}
          >
            Code
          </button>
          <button
            onClick={() => setActiveTab("details")}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === "details"
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-600 dark:text-gray-300 hover:text-purple-600"
            }`}
          >
            Details
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {activeTab === "preview" && (
            <div className="bg-gradient-to-br from-slate-100 to-blue-100 dark:from-gray-700 dark:to-blue-800 p-8 rounded-xl min-h-64 flex items-center justify-center">
              <div
                dangerouslySetInnerHTML={{ __html: component.preview }}
                className="w-full flex items-center justify-center"
              />
            </div>
          )}

          {activeTab === "code" && (
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="sm:text-lg font-semibold text-gray-900 dark:text-white">
                  React Component Code
                </h3>
                <button
                  onClick={copyCode}
                  className="flex items-center sm:text-base text-xs space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-2.5 sm:w-4 h-2.5 sm:h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <ClipboardIcon className="w-2.5 sm:w-4 h-2.5 sm:h-4" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl overflow-x-auto text-sm">
                <code>{component.code}</code>
              </pre>
            </div>
          )}

          {activeTab === "details" && (
            <div className="space-y-6">
              {/* Tags */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {component.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dependencies */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Dependencies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {component.dependencies?.map((dep, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm"
                    >
                      {dep}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Features
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        component.responsive ? "bg-green-500" : "bg-red-500"
                      }`}
                    ></div>
                    <span className="text-gray-600 dark:text-gray-300">
                      {component.responsive
                        ? "Responsive Design"
                        : "Not Responsive"}
                    </span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 mt-1"></div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-300">
                        Accessibility:{" "}
                      </span>
                      <span className="text-gray-700 dark:text-gray-200">
                        {component.accessibility}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
