// ==UserScript==
// @name           zhihu-copy-ai
// @namespace      https://github.com/sansan0/useful-userscripts
// @version        2.13
// @description    复制知乎文章和回答，或将内容导出为 PNG 图片。支持切换 AI 模型、自定义提示词、后台并行分析和查看历史记录。
// @author         sansan
// @match          https://www.zhihu.com/*
// @match          https://zhuanlan.zhihu.com/*
// @require        https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js
// @require        https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.1/marked.min.js
// @grant          unsafeWindow
// @grant          GM_setValue
// @grant          GM_getValue
// @grant          GM_addStyle
// @grant          GM_xmlhttpRequest
// @run-at         document-start
// @license        GPL-3.0 License
// @icon           data:image/png;base64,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
// ==/UserScript==

(function() {
    'use strict';

    // ========== 样式注入 ==========
    const styles = `
        /* AI分析按钮样式 */
        .ai-analyze-btn {
            position: absolute;
            padding: 4px 8px;
            font-size: 14px;
            border: 1px solid #ccc;
            border-radius: 4px;
            cursor: pointer;
            z-index: 100;
            background-color: #fff;
            color: #666;
            transition: all 0.2s;
        }
        .ai-analyze-btn:hover {
            background-color: #f0f0f0;
            border-color: #999;
        }
        .ai-analyze-btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }
        .ai-analyzed-badge {
            position: absolute;
            padding: 2px 6px;
            font-size: 12px;
            background-color: #e8f5e9;
            color: #4caf50;
            border-radius: 10px;
            z-index: 100;
        }

        /* 弹窗样式 */
        .ai-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.2s ease;
        }
        .ai-modal-overlay.hidden { display: none; }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .ai-modal {
            background: #fff;
            border-radius: 12px;
            width: 700px;
            max-width: 90vw;
            max-height: 80vh;
            display: flex;
            flex-direction: column;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            animation: slideUp 0.3s ease;
        }
        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }

        .ai-modal-header {
            padding: 16px 20px;
            border-bottom: 1px solid #eee;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .ai-modal-title {
            font-size: 16px;
            font-weight: 600;
            color: #333;
            margin: 0;
        }
        .ai-modal-close {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #999;
            padding: 0;
            line-height: 1;
        }
        .ai-modal-close:hover { color: #333; }

        .ai-modal-body {
            padding: 20px;
            overflow-y: auto;
            flex: 1;
        }

        .ai-modal-footer {
            padding: 12px 20px;
            border-top: 1px solid #eee;
            display: flex;
            justify-content: flex-end;
            gap: 10px;
        }

        .ai-analyzing {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px;
            color: #666;
        }
        .ai-spinner {
            width: 24px;
            height: 24px;
            border: 3px solid #eee;
            border-top-color: #1a73e8;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
            margin-right: 12px;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        /* Markdown内容样式 */
        .ai-markdown-content {
            font-size: 14px;
            line-height: 1.8;
            color: #333;
        }
        .ai-markdown-content h1,
        .ai-markdown-content h2,
        .ai-markdown-content h3,
        .ai-markdown-content h4,
        .ai-markdown-content h5,
        .ai-markdown-content h6 {
            margin: 16px 0 8px;
            font-weight: 600;
            line-height: 1.4;
        }
        .ai-markdown-content h1 { font-size: 20px; }
        .ai-markdown-content h2 { font-size: 18px; }
        .ai-markdown-content h3 { font-size: 16px; }
        .ai-markdown-content p { margin: 8px 0; }
        .ai-markdown-content ul, .ai-markdown-content ol {
            margin: 8px 0;
            padding-left: 24px;
        }
        .ai-markdown-content li { margin: 4px 0; }
        .ai-markdown-content code {
            background: #f5f5f5;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 13px;
            font-family: 'SFMono-Regular', Consolas, monospace;
        }
        .ai-markdown-content pre {
            background: #f5f5f5;
            padding: 12px;
            border-radius: 8px;
            overflow-x: auto;
            margin: 12px 0;
        }
        .ai-markdown-content pre code {
            background: none;
            padding: 0;
        }
        .ai-markdown-content blockquote {
            border-left: 4px solid #1a73e8;
            margin: 12px 0;
            padding: 8px 16px;
            background: #f8f9fa;
        }
        .ai-markdown-content img {
            max-width: 100%;
            height: auto;
            border-radius: 8px;
            margin: 8px 0;
        }
        .ai-markdown-content table {
            border-collapse: collapse;
            width: 100%;
            margin: 12px 0;
        }
        .ai-markdown-content th, .ai-markdown-content td {
            border: 1px solid #ddd;
            padding: 8px 12px;
            text-align: left;
        }
        .ai-markdown-content th { background: #f5f5f5; }

        /* 设置面板样式 */
        .ai-settings-panel {
            position: fixed;
            top: 80px;
            left: 10px;
            z-index: 9998;
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            padding: 16px;
            width: 320px;
            max-height: 70vh;
            overflow-y: auto;
            display: none;
        }
        .ai-settings-panel.show { display: block; }

        /* 左侧悬浮设置栏样式 */
        .zhihu-sidebar-container {
            position: fixed;
            top: 5px;
            left: 0;
            z-index: 9999;
        }
        .zhihu-sidebar-trigger {
            position: fixed;
            top: 50%;
            left: 0;
            transform: translateY(-50%);
            padding: 0;
            border: 0;
            width: 24px;
            height: 64px;
            line-height: 64px;
            text-align: center;
            font-size: 15px;
            color: #fff;
            background: #1a73e8;
            border-radius: 0 8px 8px 0;
            box-shadow: 0 1px 5px rgba(0,0,0,0.25);
            cursor: pointer;
            opacity: 0.55;
            transition: opacity 0.2s;
            z-index: 9998;
        }
        .zhihu-sidebar-trigger:hover {
            opacity: 1;
        }
        .zhihu-sidebar-content {
            position: fixed;
            top: 5px;
            left: 10px;
            box-sizing: border-box;
            max-width: calc(100vw - 20px);
            max-height: calc(100vh - 10px);
            overflow: auto;
            color: #333;
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 4px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            padding: 10px;
            transform: translateX(calc(-100% - 16px));
            visibility: hidden;
            transition: transform 0.25s ease, visibility 0s 0.25s;
            z-index: 9999;
        }
        .zhihu-sidebar-container.open .zhihu-sidebar-content {
            transform: translateX(0);
            visibility: visible;
            transition-delay: 0s;
        }
        .zhihu-sidebar-actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px;
        }
        .zhihu-sidebar-content .zhihu-sanframe {
            margin-top: 10px;
            border-top: 1px solid #e8ebef;
            padding-top: 8px;
            color: #435468;
            font-size: 13px;
            line-height: 1.65;
        }
        .zhihu-sanframe summary {
            display: list-item;
            list-style-position: inside;
            color: #22354a;
            font-weight: 600;
            cursor: pointer;
        }
        .zhihu-sanframe[open] {
            width: 420px;
            max-width: 100%;
        }
        .zhihu-sanframe-banner {
            display: block;
            margin: 10px 0 12px;
        }
        .zhihu-sanframe-banner img {
            display: block;
            width: 100%;
            height: auto;
            border-radius: 6px;
        }
        .zhihu-sanframe-usage,
        .zhihu-sanframe-intro {
            margin: 10px 0 0;
            text-wrap: balance;
        }
        .zhihu-sanframe-usage strong {
            color: #1769c2;
            font-weight: 700;
            white-space: nowrap;
        }
        .zhihu-sanframe-intro strong {
            display: block;
            margin-bottom: 4px;
            font-size: 14px;
            color: #173653;
        }
        .zhihu-sanframe-features,
        .zhihu-sanframe-footer {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 6px 16px;
            margin-top: 10px;
            font-size: 12px;
            color: #53677c;
            white-space: nowrap;
        }
        .zhihu-sanframe-features a {
            color: #1769c2;
            text-decoration: underline;
            text-underline-offset: 2px;
        }
        .zhihu-sanframe-footer {
            justify-content: space-between;
            border-top: 1px solid #e8ebef;
            padding-top: 10px;
        }
        .zhihu-sanframe-footer a {
            padding: 6px 12px;
            border-radius: 6px;
            background: #1769c2;
            color: #fff;
            font-size: 13px;
            font-weight: 600;
            text-decoration: none;
        }
        .zhihu-sanframe-footer a:hover {
            background: #11559f;
        }

        /* 历史记录弹窗样式 - 重新设计 */
        .ai-history-modal {
            width: 90vw;
            max-width: 1000px;
            max-height: 85vh;
        }
        .ai-history-stats {
            font-size: 13px;
            color: #666;
            margin-left: 15px;
        }
        .ai-history-list {
            max-height: 70vh;
            overflow-y: auto;
            padding: 10px;
        }
        .ai-history-empty {
            text-align: center;
            padding: 40px;
            color: #999;
        }

        /* 无效数据提示样式 */
        .ai-invalid-data-section {
            background: #fff3e0;
            border: 1px solid #ffb74d;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 15px;
        }
        .ai-invalid-data-title {
            font-size: 14px;
            font-weight: 600;
            color: #e65100;
            margin-bottom: 10px;
        }
        .ai-invalid-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 12px;
            background: #fff;
            border-radius: 4px;
            margin-bottom: 6px;
            font-size: 13px;
        }
        .ai-invalid-item:last-child {
            margin-bottom: 0;
        }
        .ai-invalid-delete {
            background: #d32f2f;
            color: #fff;
            border: none;
            padding: 4px 10px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
        }
        .ai-invalid-delete:hover {
            background: #b71c1c;
        }

        /* 提示词使用统计和版本管理样式 */
        .ai-prompt-usage-info {
            background: #e3f2fd;
            padding: 10px 15px;
            border-radius: 6px;
            margin-bottom: 15px;
            font-size: 13px;
            color: #1565c0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
        }
        .ai-prompt-usage-warning {
            color: #e65100;
            font-size: 12px;
        }
        .ai-prompt-versions {
            margin-top: 15px;
            border-top: 1px solid #eee;
            padding-top: 15px;
        }
        .ai-prompt-versions-title {
            font-size: 13px;
            font-weight: 600;
            color: #333;
            margin-bottom: 10px;
        }
        .ai-prompt-versions-list {
            max-height: 200px;
            overflow-y: auto;
        }
        .ai-prompt-version-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 12px;
            background: #fafafa;
            border-radius: 6px;
            margin-bottom: 6px;
            border: 1px solid #eee;
        }
        .ai-prompt-version-item.current {
            background: #e8f5e9;
            border-color: #a5d6a7;
        }
        .ai-prompt-version-info {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
        }
        .ai-prompt-version-name {
            font-size: 13px;
            font-weight: 500;
            color: #333;
        }
        .ai-prompt-version-stats {
            font-size: 11px;
            color: #1a73e8;
            background: #e3f2fd;
            padding: 2px 8px;
            border-radius: 10px;
        }
        .ai-prompt-version-date {
            font-size: 11px;
            color: #999;
        }
        .ai-prompt-version-current {
            font-size: 11px;
            color: #4caf50;
            font-weight: 500;
        }
        .ai-prompt-version-use {
            background: #fff;
            border: 1px solid #1a73e8;
            color: #1a73e8;
            padding: 4px 10px;
            border-radius: 4px;
            font-size: 11px;
            cursor: pointer;
        }
        .ai-prompt-version-use:hover:not(:disabled) {
            background: #e3f2fd;
        }
        .ai-prompt-version-use:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
        .ai-prompt-version-actions {
            display: flex;
            gap: 6px;
        }
        .ai-prompt-version-view {
            background: #fff;
            border: 1px solid #4caf50;
            color: #4caf50;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 11px;
            cursor: pointer;
        }
        .ai-prompt-version-view:hover {
            background: #e8f5e9;
        }

        /* 版本管理器样式 */
        .ai-version-manager-item {
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            margin-bottom: 12px;
            overflow: hidden;
        }
        .ai-version-manager-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 15px;
            background: #f8f9fa;
            border-bottom: 1px solid #eee;
        }
        .ai-version-manager-info {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .ai-version-manager-name {
            font-weight: 500;
            font-size: 14px;
        }
        .ai-version-manager-stats {
            background: #e3f2fd;
            color: #1565c0;
            padding: 2px 8px;
            border-radius: 10px;
            font-size: 11px;
        }
        .ai-version-manager-date {
            font-size: 11px;
            color: #999;
        }
        .ai-version-manager-actions {
            display: flex;
            gap: 8px;
        }
        .ai-version-filter-btn {
            background: #1a73e8;
            color: #fff;
            border: none;
            padding: 6px 12px;
            border-radius: 4px;
            font-size: 12px;
            cursor: pointer;
        }
        .ai-version-filter-btn:hover {
            background: #1557b0;
        }
        .ai-version-delete-btn {
            background: none;
            border: 1px solid #d32f2f;
            color: #d32f2f;
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 12px;
            cursor: pointer;
        }
        .ai-version-delete-btn:hover {
            background: #ffebee;
        }
        .ai-version-manager-content {
            padding: 12px 15px;
        }

        /* 版本关联文章样式 */
        .ai-version-article-item {
            border: 1px solid #eee;
            border-radius: 6px;
            padding: 10px 12px;
            margin-bottom: 8px;
        }
        .ai-version-article-info {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 6px;
        }
        .ai-version-article-link {
            color: #1a73e8;
            text-decoration: none;
            font-weight: 500;
        }
        .ai-version-article-link:hover {
            text-decoration: underline;
        }
        .ai-version-article-count {
            font-size: 11px;
            color: #666;
        }
        .ai-version-article-preview {
            font-size: 12px;
            color: #666;
            line-height: 1.5;
        }

        /* 筛选结果样式 */
        .ai-filtered-article {
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            margin-bottom: 12px;
            overflow: hidden;
        }
        .ai-filtered-article-header {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px 15px;
            background: #f8f9fa;
            border-bottom: 1px solid #eee;
        }
        .ai-filtered-article-preview {
            padding: 10px 15px;
            font-size: 12px;
            color: #666;
            background: #fafafa;
            border-bottom: 1px solid #eee;
        }
        .ai-filtered-analyses {
            padding: 15px;
        }
        .ai-filtered-analysis-item {
            border: 1px solid #eee;
            border-radius: 6px;
            margin-bottom: 10px;
            overflow: hidden;
        }
        .ai-filtered-analysis-item:last-child {
            margin-bottom: 0;
        }
        .ai-filtered-analysis-meta {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 12px;
            background: #f5f5f5;
            border-bottom: 1px solid #eee;
            font-size: 12px;
            color: #666;
        }
        .ai-filtered-copy-btn {
            background: none;
            border: 1px solid #4caf50;
            color: #4caf50;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 11px;
            cursor: pointer;
        }
        .ai-filtered-copy-btn:hover {
            background: #e8f5e9;
        }
        .ai-filtered-export-btn {
            background: none;
            border: 1px solid #1a73e8;
            color: #1a73e8;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 11px;
            cursor: pointer;
        }
        .ai-filtered-export-btn:hover {
            background: #e3f2fd;
        }
        .ai-filtered-delete-btn {
            background: none;
            border: 1px solid #d32f2f;
            color: #d32f2f;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 11px;
            cursor: pointer;
            margin-left: auto;
        }
        .ai-filtered-delete-btn:hover {
            background: #ffebee;
        }
        .ai-filtered-analysis-item .ai-markdown-content {
            padding: 12px;
        }

        /* 文章卡片样式 */
        .ai-article-card {
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            margin-bottom: 12px;
            background: #fff;
            overflow: hidden;
        }
        .ai-article-header {
            padding: 12px 15px;
            background: linear-gradient(135deg, #f8f9fa, #fff);
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            border-bottom: 1px solid transparent;
            transition: all 0.2s;
        }
        .ai-article-header:hover {
            background: linear-gradient(135deg, #f0f4f8, #f8f9fa);
        }
        .ai-article-header[data-expanded="true"] {
            border-bottom-color: #e0e0e0;
        }
        .ai-article-info {
            flex: 1;
        }
        .ai-article-title-row {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 6px;
        }
        .ai-article-expand-icon {
            color: #666;
            font-size: 10px;
            transition: transform 0.2s;
        }
        .ai-article-number {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            background: #e3f2fd;
            color: #1565c0;
            font-size: 12px;
            font-weight: 600;
            flex-shrink: 0;
        }
        .ai-article-id {
            font-weight: 500;
            font-size: 14px;
            color: #333;
        }
        .ai-article-goto-link {
            color: #1a73e8;
            text-decoration: none;
            font-size: 11px;
            font-weight: normal;
            margin-left: auto;
            white-space: nowrap;
            padding: 2px 6px;
            border-radius: 4px;
            transition: background 0.15s;
        }
        .ai-article-goto-link:hover {
            text-decoration: underline;
            background: #e3f2fd;
        }
        .ai-article-count {
            background: #e3f2fd;
            color: #1565c0;
            padding: 2px 8px;
            border-radius: 10px;
            font-size: 11px;
            font-weight: 500;
        }
        .ai-article-date {
            color: #999;
            font-size: 12px;
        }
        .ai-article-preview {
            color: #666;
            font-size: 12px;
            line-height: 1.5;
            margin-left: 20px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            max-width: 700px;
        }
        /* .ai-article-delete 已由 .ai-act-btn.danger 统一管理 */

        /* 文章内容区域 */
        .ai-article-content {
            display: flex;
            flex-direction: row;
            border-top: 1px solid #eee;
        }
        .ai-article-original {
            width: 35%;
            min-width: 35%;
            max-width: 35%;
            padding: 15px;
            background: #fafafa;
            border-right: 1px solid #eee;
            max-height: 400px;
            overflow-y: auto;
            flex-shrink: 0;
        }
        .ai-article-analyses {
            width: 65%;
            min-width: 65%;
            padding: 15px;
            padding-right: 20px;
            max-height: 400px;
            overflow-y: auto;
            overflow-x: hidden;
            flex-grow: 1;
            box-sizing: border-box;
        }
        .ai-section-label {
            font-size: 12px;
            color: #666;
            font-weight: 600;
            margin-bottom: 10px;
            padding-bottom: 6px;
            border-bottom: 1px solid #eee;
        }
        .ai-original-text {
            font-size: 13px;
            line-height: 1.7;
            color: #333;
            white-space: pre-wrap;
            word-break: break-word;
        }

        /* 历史记录中的标签页样式 */
        .ai-history-tabs-nav {
            display: flex;
            align-items: center;
            gap: 6px;
            margin-bottom: 12px;
            padding-bottom: 10px;
            border-bottom: 1px solid #eee;
        }
        .ai-history-nav-btn {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 4px 8px;
            cursor: pointer;
            font-size: 11px;
            flex-shrink: 0;
        }
        .ai-history-nav-btn:disabled {
            opacity: 0.4;
            cursor: not-allowed;
        }
        .ai-history-nav-btn:not(:disabled):hover {
            background: #f0f0f0;
        }
        .ai-history-tabs-scroll {
            display: flex;
            gap: 6px;
            overflow-x: auto;
            scrollbar-width: none;
            flex: 1;
        }
        .ai-history-tabs-scroll::-webkit-scrollbar {
            display: none;
        }
        .ai-history-tab {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 14px;
            padding: 5px 12px;
            font-size: 11px;
            cursor: pointer;
            white-space: nowrap;
            transition: all 0.2s;
        }
        .ai-history-tab:hover {
            border-color: #1a73e8;
            color: #1a73e8;
        }
        .ai-history-tab.active {
            background: #1a73e8;
            border-color: #1a73e8;
            color: #fff;
        }
        .ai-history-tabs-content {
            min-height: 150px;
            overflow-x: hidden;
            word-wrap: break-word;
            overflow-wrap: break-word;
        }
        .ai-history-tab-content {
            display: none;
        }
        .ai-history-tab-content .ai-markdown-content {
            word-wrap: break-word;
            overflow-wrap: break-word;
            overflow-x: auto;
        }
        .ai-history-tab-content.active {
            display: block;
        }
        .ai-history-analysis-meta {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 10px;
            flex-wrap: wrap;
        }
        .ai-history-analysis-time {
            font-size: 12px;
            color: #999;
        }
        .ai-history-view-prompt {
            background: none;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 3px 8px;
            font-size: 11px;
            cursor: pointer;
            color: #666;
        }
        .ai-history-view-prompt:hover {
            border-color: #1a73e8;
            color: #1a73e8;
        }
        .ai-history-analysis-delete {
            background: none;
            border: 1px solid #d32f2f;
            border-radius: 4px;
            padding: 3px 10px;
            font-size: 11px;
            cursor: pointer;
            color: #d32f2f;
            flex-shrink: 0;
        }
        .ai-history-analysis-delete:hover {
            background: #ffebee;
        }
        .ai-history-copy-result,
        .ai-history-export-result {
            background: none;
            border: 1px solid #4caf50;
            border-radius: 4px;
            padding: 3px 10px;
            font-size: 11px;
            cursor: pointer;
            color: #4caf50;
        }
        .ai-history-copy-result:hover,
        .ai-history-export-result:hover {
            background: #e8f5e9;
        }
        .ai-history-export-result {
            border-color: #1a73e8;
            color: #1a73e8;
        }
        .ai-history-export-result:hover {
            background: #e3f2fd;
        }
        .ai-history-prompt-full {
            background: #f5f5f5;
            border-radius: 6px;
            padding: 10px;
            margin-bottom: 10px;
        }
        .ai-history-prompt-text {
            font-size: 12px;
            line-height: 1.6;
            color: #555;
            white-space: pre-wrap;
            word-break: break-word;
        }

        /* 单条分析样式 */
        .ai-analysis-item {
            background: #fff;
            border: 1px solid #e8e8e8;
            border-radius: 6px;
            margin-bottom: 10px;
            overflow: hidden;
        }
        .ai-analysis-item:last-child {
            margin-bottom: 0;
        }
        .ai-analysis-header {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 12px;
            background: #f5f5f5;
            border-bottom: 1px solid #e8e8e8;
        }
        .ai-analysis-prompt-tag {
            background: linear-gradient(135deg, #1a73e8, #4285f4);
            color: #fff;
            padding: 3px 10px;
            border-radius: 12px;
            font-size: 11px;
            font-weight: 500;
        }
        .ai-analysis-time {
            color: #999;
            font-size: 11px;
        }
        .ai-analysis-delete {
            margin-left: auto;
            background: none;
            border: none;
            color: #999;
            cursor: pointer;
            font-size: 11px;
            padding: 2px 6px;
        }
        .ai-analysis-delete:hover {
            color: #d32f2f;
        }
        .ai-analysis-prompt-detail {
            padding: 8px 12px;
            background: #fafafa;
            font-size: 11px;
            color: #666;
            border-bottom: 1px solid #f0f0f0;
        }
        .ai-analysis-result {
            padding: 12px;
        }
        .ai-analysis-result .ai-markdown-content {
            font-size: 13px;
        }

        /* 统一分析弹窗样式 */
        .ai-tabs-container {
            border-bottom: 1px solid #eee;
        }
        .ai-tabs-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 15px;
            background: #f8f9fa;
            border-bottom: 1px solid #eee;
        }
        .ai-tabs-nav {
            display: flex;
            align-items: center;
            gap: 8px;
            flex: 1;
            overflow: hidden;
        }
        .ai-tab-nav-btn {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 4px 8px;
            cursor: pointer;
            font-size: 12px;
            flex-shrink: 0;
        }
        .ai-tab-nav-btn:disabled {
            opacity: 0.4;
            cursor: not-allowed;
        }
        .ai-tab-nav-btn:not(:disabled):hover {
            background: #f0f0f0;
        }
        .ai-tabs-scroll {
            display: flex;
            gap: 6px;
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
            flex: 1;
        }
        .ai-tabs-scroll::-webkit-scrollbar {
            display: none;
        }
        .ai-tab-btn {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 16px;
            padding: 6px 14px;
            font-size: 12px;
            cursor: pointer;
            white-space: nowrap;
            transition: all 0.2s;
        }
        .ai-tab-btn:hover {
            border-color: #1a73e8;
            color: #1a73e8;
        }
        .ai-tab-btn.active {
            background: #1a73e8;
            border-color: #1a73e8;
            color: #fff;
        }
        .ai-tabs-count {
            font-size: 12px;
            color: #666;
            flex-shrink: 0;
            margin-left: 10px;
        }
        .ai-tabs-body {
            padding: 15px;
            max-height: 50vh;
            overflow-y: auto;
        }
        .ai-tab-content {
            display: none;
        }
        .ai-tab-content.active {
            display: block;
        }
        .ai-analysis-meta {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 12px;
            padding-bottom: 10px;
            border-bottom: 1px solid #eee;
        }
        .ai-analysis-meta .ai-analysis-time {
            font-size: 12px;
            color: #999;
        }
        .ai-view-prompt-btn,
        .ai-reanalyze-btn {
            background: none;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 4px 10px;
            font-size: 11px;
            cursor: pointer;
            color: #666;
        }
        .ai-view-prompt-btn:hover {
            border-color: #1a73e8;
            color: #1a73e8;
        }
        .ai-reanalyze-btn {
            border-color: #ff9800;
            color: #ff9800;
        }
        .ai-reanalyze-btn:hover {
            background: #fff3e0;
        }
        .ai-copy-result-btn,
        .ai-export-result-btn {
            background: none;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 4px 10px;
            font-size: 11px;
            cursor: pointer;
            color: #666;
        }
        .ai-copy-result-btn:hover {
            border-color: #1a73e8;
            color: #1a73e8;
        }
        .ai-export-result-btn:hover {
            border-color: #4caf50;
            color: #4caf50;
        }
        .ai-prompt-full {
            background: #f5f5f5;
            border-radius: 6px;
            padding: 12px;
            margin-bottom: 12px;
            font-size: 12px;
            line-height: 1.6;
        }
        .ai-prompt-full-content {
            white-space: pre-wrap;
            word-break: break-word;
            color: #555;
        }
        .ai-no-analysis {
            text-align: center;
            padding: 40px 20px;
            color: #666;
        }
        .ai-new-analysis-row {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px 0;
            border-top: 1px solid #eee;
        }
        .ai-prompt-selector {
            flex: 1;
            padding: 8px 12px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 13px;
            max-width: 300px;
        }
        /* .ai-start-analysis-btn 已由 .ai-act-btn.primary 统一管理 */

        .ai-settings-title {
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 12px;
            padding-bottom: 8px;
            border-bottom: 1px solid #eee;
        }
        .ai-settings-row {
            margin-bottom: 12px;
        }
        .ai-settings-label {
            display: block;
            font-size: 12px;
            color: #666;
            margin-bottom: 4px;
        }
        .ai-settings-input {
            width: 100%;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 13px;
            box-sizing: border-box;
        }
        .ai-settings-input:focus {
            outline: none;
            border-color: #1a73e8;
        }
        .ai-settings-select {
            width: 100%;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 13px;
            background: #fff;
            cursor: pointer;
        }
        .ai-settings-btn {
            padding: 8px 16px;
            border: 1px solid #ddd;
            border-radius: 4px;
            background: #fff;
            font-size: 13px;
            cursor: pointer;
            margin-right: 8px;
            margin-top: 8px;
        }
        .ai-settings-btn:hover { background: #f5f5f5; }
        .ai-settings-btn.primary {
            background: #1a73e8;
            color: #fff;
            border-color: #1a73e8;
        }
        .ai-settings-btn.primary:hover { background: #1557b0; }
        .ai-settings-btn.danger {
            color: #d32f2f;
            border-color: #d32f2f;
        }
        .ai-settings-btn.danger:hover { background: #ffebee; }

        /* 提示词管理样式 */
        .ai-prompt-item {
            background: #f9f9f9;
            border: 1px solid #eee;
            border-radius: 6px;
            padding: 10px;
            margin-bottom: 8px;
            cursor: pointer;
            transition: all 0.2s;
        }
        .ai-prompt-item:hover {
            background: #f0f0f0;
        }
        .ai-prompt-item.active {
            background: #e3f2fd;
            border-color: #1a73e8;
        }
        .ai-prompt-name {
            font-weight: 500;
            font-size: 13px;
            margin-bottom: 4px;
        }
        .ai-prompt-preview {
            font-size: 11px;
            color: #666;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .ai-prompt-actions {
            display: flex;
            gap: 4px;
            margin-top: 6px;
        }
        .ai-prompt-actions button {
            padding: 2px 6px;
            font-size: 11px;
            border: 1px solid #ddd;
            background: #fff;
            border-radius: 3px;
            cursor: pointer;
        }
        .ai-prompt-actions button:hover {
            background: #f0f0f0;
        }

        /* 强制重新分析按钮 */
        .ai-force-btn {
            font-size: 12px;
            padding: 4px 8px;
            background: #ff9800;
            color: #fff;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            margin-left: 4px;
        }
        .ai-force-btn:hover { background: #f57c00; }

        /* 回复按钮样式 */
        .ai-retry-btn {
            background: #fff;
            border: 1px solid #1a73e8;
            color: #1a73e8;
            padding: 8px 16px;
            border-radius: 4px;
            font-size: 13px;
            cursor: pointer;
        }
        .ai-retry-btn:hover { background: #e8f0fe; }

        /* 分析弹窗中的快速模型切换 */
        .ai-model-selector {
            padding: 6px 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 12px;
            background: #fff;
            cursor: pointer;
            flex: 1;
            min-width: 0;
            max-width: 360px;
        }
        .ai-model-selector-label {
            font-size: 12px;
            color: #666;
            margin-right: 4px;
            white-space: nowrap;
        }

        /* ========== 管理弹窗紧凑列表 ========== */
        .ai-mgr-list {
            max-height: 55vh;
            overflow-y: auto;
            border: 1px solid #eee;
            border-radius: 8px;
        }
        .ai-mgr-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px 14px;
            border-bottom: 1px solid #f0f0f0;
            cursor: pointer;
            transition: background 0.15s;
        }
        .ai-mgr-item:last-child { border-bottom: none; }
        .ai-mgr-item:hover { background: #f8f9fa; }
        .ai-mgr-item.active { background: #e8f0fe; }
        .ai-mgr-radio {
            width: 16px;
            height: 16px;
            border: 2px solid #ccc;
            border-radius: 50%;
            flex-shrink: 0;
            transition: all 0.15s;
        }
        .ai-mgr-item.active .ai-mgr-radio {
            border-color: #1a73e8;
            background: #1a73e8;
            box-shadow: inset 0 0 0 3px #fff;
        }
        .ai-mgr-info {
            flex: 1;
            min-width: 0;
        }
        .ai-mgr-name {
            font-size: 13px;
            font-weight: 500;
            color: #333;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .ai-mgr-name .badge {
            font-size: 10px;
            color: #1a73e8;
            background: #e3f2fd;
            padding: 1px 6px;
            border-radius: 8px;
            font-weight: 500;
        }
        .ai-mgr-item.active .ai-mgr-name .badge {
            background: #1a73e8;
            color: #fff;
        }
        .ai-mgr-detail {
            font-size: 11px;
            color: #888;
            margin-top: 2px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .ai-mgr-actions {
            display: flex;
            gap: 4px;
            flex-shrink: 0;
            opacity: 0.5;
            transition: opacity 0.15s;
        }
        .ai-mgr-item:hover .ai-mgr-actions { opacity: 1; }
        .ai-mgr-actions button {
            padding: 3px 8px;
            font-size: 11px;
            border: 1px solid #ddd;
            background: #fff;
            border-radius: 3px;
            cursor: pointer;
            color: #666;
        }
        .ai-mgr-actions button:hover { background: #f5f5f5; }
        .ai-mgr-actions .del { color: #d32f2f; border-color: #eaadad; }
        .ai-mgr-actions .del:hover { background: #ffebee; }
        .ai-mgr-actions .restore { color: #ff9800; border-color: #ffe0b2; }
        .ai-mgr-actions .restore:hover { background: #fff3e0; }
        .ai-mgr-empty {
            padding: 30px 20px;
            text-align: center;
            color: #999;
            font-size: 13px;
        }
        .ai-mgr-footer-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-top: 12px;
        }

        /* 设置面板选项卡 */
        .ai-settings-tabs {
            display: flex;
            border-bottom: 2px solid #f0f0f0;
            padding: 0 20px;
            background: #fafafa;
        }
        .ai-settings-tab {
            padding: 10px 22px;
            font-size: 13px;
            color: #888;
            cursor: pointer;
            border-bottom: 2px solid transparent;
            margin-bottom: -2px;
            transition: all 0.15s;
            user-select: none;
        }
        .ai-settings-tab:hover { color: #333; }
        .ai-settings-tab.active {
            color: #1a73e8;
            border-bottom-color: #1a73e8;
            font-weight: 500;
        }

        /* ========== 流式请求状态条 ========== */
        .ai-stream-status {
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            margin-bottom: 12px;
            overflow: hidden;
            background: #fff;
            transition: all 0.2s;
        }
        .ai-stream-status-main {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px 14px;
            font-size: 13px;
        }
        .ai-stream-status-icon {
            width: 18px;
            height: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .ai-stream-status-spinner {
            width: 14px;
            height: 14px;
            border: 2px solid rgba(0, 0, 0, 0.1);
            border-top-color: currentColor;
            border-radius: 50%;
            animation: spin 0.7s linear infinite;
        }
        .ai-stream-status-text {
            flex: 1;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
        }
        .ai-stream-status-meta {
            font-size: 11px;
            color: #999;
            font-weight: normal;
            font-family: 'SFMono-Regular', Consolas, monospace;
        }
        .ai-stream-status-toggle {
            background: none;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 3px 9px;
            font-size: 11px;
            cursor: pointer;
            color: #666;
            white-space: nowrap;
        }
        .ai-stream-status-toggle:hover {
            background: #f5f5f5;
        }

        /* 阶段配色 */
        .ai-stream-status[data-stage="preparing"] {
            border-color: #cfd8dc;
            background: #fafafa;
            color: #546e7a;
        }
        .ai-stream-status[data-stage="sending"] {
            border-color: #90caf9;
            background: #e3f2fd;
            color: #1565c0;
        }
        .ai-stream-status[data-stage="connected"] {
            border-color: #80cbc4;
            background: #e0f2f1;
            color: #00695c;
        }
        .ai-stream-status[data-stage="receiving"] {
            border-color: #a5d6a7;
            background: #e8f5e9;
            color: #2e7d32;
        }
        .ai-stream-status[data-stage="done"] {
            border-color: #81c784;
            background: #e8f5e9;
            color: #1b5e20;
        }
        .ai-stream-status[data-stage="error"] {
            border-color: #ef9a9a;
            background: #ffebee;
            color: #c62828;
        }
        .ai-stream-status[data-stage="done"] .ai-stream-status-spinner,
        .ai-stream-status[data-stage="error"] .ai-stream-status-spinner {
            display: none;
        }

        /* 请求详情面板 */
        .ai-stream-details {
            border-top: 1px solid rgba(0, 0, 0, 0.08);
            padding: 10px 14px;
            background: rgba(255, 255, 255, 0.6);
            display: none;
            font-family: 'SFMono-Regular', Consolas, monospace;
            font-size: 11px;
            line-height: 1.7;
        }
        .ai-stream-details.open {
            display: block;
        }
        .ai-stream-details-row {
            display: flex;
            gap: 8px;
            margin-bottom: 4px;
            word-break: break-all;
        }
        .ai-stream-details-label {
            color: #1a73e8;
            font-weight: 600;
            flex-shrink: 0;
            min-width: 64px;
        }
        .ai-stream-details-value {
            color: #333;
            flex: 1;
            white-space: pre-wrap;
            word-break: break-all;
        }
        .ai-stream-details-value.body {
            background: #f5f5f5;
            padding: 6px 8px;
            border-radius: 4px;
            max-height: 120px;
            overflow-y: auto;
        }
        .ai-stream-copy-btn {
            background: none;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 3px 9px;
            font-size: 11px;
            cursor: pointer;
            color: #666;
            white-space: nowrap;
            margin-left: 4px;
        }
        .ai-stream-copy-btn:hover {
            background: #f5f5f5;
            border-color: #1a73e8;
            color: #1a73e8;
        }
        .ai-stream-error-msg {
            margin-top: 4px;
            padding: 8px 10px;
            background: #fff;
            border-left: 3px solid #c62828;
            border-radius: 0 4px 4px 0;
            font-size: 12px;
            color: #c62828;
            white-space: pre-wrap;
            word-break: break-all;
        }

        /* 流式结果容器（独立于 tab 系统，避免被 .ai-tab-content 的 display:none 隐藏） */
        .ai-stream-result-wrapper {
            display: block;
            padding: 12px;
            border-top: 1px solid #eee;
            background: #fff;
        }

        /* 思考过程折叠区 */
        .ai-reasoning-box {
            border: 1px solid #d1c4e9;
            background: #f3e5f5;
            border-radius: 8px;
            margin-bottom: 10px;
            overflow: hidden;
        }
        .ai-reasoning-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 8px 12px;
            background: #ede7f6;
            cursor: pointer;
            font-size: 12px;
            color: #5e35b1;
            font-weight: 500;
            user-select: none;
        }
        .ai-reasoning-header:hover {
            background: #e1d4f5;
        }
        .ai-reasoning-header-info {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .ai-reasoning-icon {
            font-size: 14px;
        }
        .ai-reasoning-stats {
            font-size: 11px;
            color: #7e57c2;
            font-weight: normal;
        }
        .ai-reasoning-toggle-icon {
            font-size: 10px;
            color: #7e57c2;
            transition: transform 0.2s;
        }
        .ai-reasoning-box.expanded .ai-reasoning-toggle-icon {
            transform: rotate(180deg);
        }
        .ai-reasoning-body {
            display: none;
            padding: 10px 12px;
            font-size: 12px;
            line-height: 1.7;
            color: #4527a0;
            white-space: pre-wrap;
            word-break: break-word;
            max-height: 240px;
            overflow-y: auto;
            background: #fff;
        }
        .ai-reasoning-box.expanded .ai-reasoning-body {
            display: block;
        }

        /* ========== 自定义确认弹窗 ========== */
        .ai-confirm-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0, 0, 0, 0.45);
            z-index: 100001;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.15s ease;
        }
        .ai-confirm-dialog {
            background: #fff;
            border-radius: 12px;
            width: 400px;
            max-width: 88vw;
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
            animation: slideUp 0.2s ease;
            overflow: hidden;
        }
        .ai-confirm-body {
            padding: 24px 24px 16px;
        }
        .ai-confirm-icon {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
            margin-bottom: 14px;
        }
        .ai-confirm-icon.warn {
            background: #fff3e0;
            color: #e65100;
        }
        .ai-confirm-icon.danger {
            background: #ffebee;
            color: #c62828;
        }
        .ai-confirm-icon.info {
            background: #e3f2fd;
            color: #1565c0;
        }
        .ai-confirm-title {
            font-size: 16px;
            font-weight: 600;
            color: #1a1a1a;
            margin-bottom: 8px;
        }
        .ai-confirm-message {
            font-size: 13px;
            color: #666;
            line-height: 1.6;
        }
        .ai-confirm-footer {
            padding: 12px 24px 20px;
            display: flex;
            justify-content: flex-end;
            gap: 8px;
        }
        .ai-confirm-btn {
            padding: 8px 20px;
            border-radius: 6px;
            font-size: 13px;
            cursor: pointer;
            border: 1px solid #ddd;
            background: #fff;
            color: #333;
            transition: all 0.15s;
        }
        .ai-confirm-btn:hover {
            background: #f5f5f5;
        }
        .ai-confirm-btn.primary {
            background: #1a73e8;
            border-color: #1a73e8;
            color: #fff;
        }
        .ai-confirm-btn.primary:hover {
            background: #1557b0;
        }
        .ai-confirm-btn.danger {
            background: #d32f2f;
            border-color: #d32f2f;
            color: #fff;
        }
        .ai-confirm-btn.danger:hover {
            background: #b71c1c;
        }

        /* ========== 改进的 Toast 提示 ========== */
        .ai-toast {
            position: fixed;
            top: 24px;
            left: 50%;
            transform: translateX(-50%) translateY(-20px);
            padding: 10px 20px 10px 16px;
            border-radius: 8px;
            z-index: 1000000;
            font-size: 13px;
            pointer-events: none;
            display: flex;
            align-items: center;
            gap: 8px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
            opacity: 0;
            animation: toastIn 0.3s ease forwards;
            white-space: nowrap;
        }
        .ai-toast.success {
            background: #f0fdf4;
            color: #166534;
            border: 1px solid #bbf7d0;
        }
        .ai-toast.error {
            background: #fef2f2;
            color: #991b1b;
            border: 1px solid #fecaca;
        }
        .ai-toast.info {
            background: #eff6ff;
            color: #1e40af;
            border: 1px solid #bfdbfe;
        }
        .ai-toast-icon {
            font-size: 16px;
            flex-shrink: 0;
        }
        @keyframes toastIn {
            from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
            to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes toastOut {
            from { opacity: 1; transform: translateX(-50%) translateY(0); }
            to { opacity: 0; transform: translateX(-50%) translateY(-20px); }
        }

        /* ========== 表单 inline 校验 ========== */
        .ai-settings-input.invalid {
            border-color: #d32f2f;
            background: #fff8f8;
        }
        .ai-field-error {
            font-size: 11px;
            color: #d32f2f;
            margin-top: 3px;
            display: none;
        }
        .ai-field-error.show {
            display: block;
        }

        /* ========== 统一操作按钮 ========== */
        .ai-act-btn {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            padding: 5px 12px;
            border: 1px solid #d9d9d9;
            border-radius: 6px;
            background: #fff;
            font-size: 12px;
            line-height: 1.4;
            cursor: pointer;
            color: #555;
            white-space: nowrap;
            transition: all 0.15s;
        }
        .ai-act-btn:hover {
            border-color: #1a73e8;
            color: #1a73e8;
            background: #f0f7ff;
        }
        .ai-act-btn.primary {
            background: #1a73e8;
            border-color: #1a73e8;
            color: #fff;
        }
        .ai-act-btn.primary:hover {
            background: #1557b0;
            border-color: #1557b0;
        }
        .ai-act-btn.success {
            border-color: #52c41a;
            color: #52c41a;
        }
        .ai-act-btn.success:hover {
            background: #f6ffed;
        }
        .ai-act-btn.warn {
            border-color: #faad14;
            color: #d48806;
        }
        .ai-act-btn.warn:hover {
            background: #fffbe6;
        }
        .ai-act-btn.danger {
            border-color: #ff4d4f;
            color: #ff4d4f;
        }
        .ai-act-btn.danger:hover {
            background: #fff2f0;
        }
        .ai-act-btn:disabled {
            opacity: 0.45;
            cursor: not-allowed;
        }
        .ai-act-btn-group {
            display: flex;
            align-items: center;
            gap: 6px;
            flex-wrap: wrap;
        }

        /* ========== 统一弹窗 footer ========== */
        .ai-modal-footer-unified {
            padding: 12px 20px;
            border-top: 1px solid #f0f0f0;
            display: flex;
            justify-content: flex-end;
            gap: 8px;
        }

        /* ========== 原文折叠面板（分析弹窗） ========== */
        .ai-source-bar {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px 16px;
            background: #f8f9fa;
            border-bottom: 1px solid #eee;
            font-size: 12px;
            color: #666;
        }
        .ai-source-bar a {
            color: #1a73e8;
            text-decoration: none;
            font-weight: 500;
        }
        .ai-source-bar a:hover {
            text-decoration: underline;
        }
        /* AI 分析弹窗左右分栏布局 */
        .ai-modal-split {
            display: flex;
            flex-direction: row;
            flex: 1;
            overflow: hidden;
        }
        .ai-modal-original-panel {
            width: 320px;
            min-width: 260px;
            background: #fafafa;
            border-right: 1px solid #eee;
            display: none;
            flex-direction: column;
            overflow: hidden;
        }
        .ai-modal-original-panel.visible {
            display: flex;
        }
        .ai-modal-original-panel .ai-panel-label {
            padding: 10px 14px;
            font-size: 12px;
            color: #666;
            font-weight: 600;
            border-bottom: 1px solid #eee;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .ai-modal-original-panel .ai-panel-label span {
            font-weight: normal;
            color: #bbb;
        }
        .ai-modal-original-panel .ai-original-text {
            flex: 1;
            overflow-y: auto;
            padding: 14px;
            font-size: 13px;
            line-height: 1.7;
            color: #333;
            white-space: pre-wrap;
            word-break: break-word;
        }
        .ai-modal-analysis-main {
            flex: 1;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            min-width: 0;
        }
        .ai-toggle-original-btn {
            margin-left: auto;
            padding: 3px 10px;
            font-size: 12px;
            border: 1px solid #ddd;
            border-radius: 4px;
            background: #fff;
            cursor: pointer;
            color: #555;
            transition: all 0.15s;
        }
        .ai-toggle-original-btn:hover {
            background: #f0f4f8;
            border-color: #1a73e8;
            color: #1a73e8;
        }
        .ai-toggle-original-btn.active {
            background: #e3f2fd;
            border-color: #1a73e8;
            color: #1a73e8;
        }

        /* ========== 分析 meta 区改进 ========== */
        .ai-analysis-meta-v2 {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 12px;
            padding-bottom: 10px;
            border-bottom: 1px solid #f0f0f0;
            flex-wrap: wrap;
        }
        .ai-analysis-meta-left {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 12px;
            color: #999;
            flex-wrap: wrap;
        }
        .ai-analysis-meta-left .model-tag {
            color: #1565c0;
            background: #e3f2fd;
            padding: 2px 8px;
            border-radius: 10px;
            font-size: 11px;
        }

        /* ========== 悬停下拉框 ========== */
        .ai-prompt-dropdown {
            position: absolute;
            background: #fff;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.15);
            z-index: 10000;
            min-width: 160px;
            max-width: 220px;
            padding: 4px 0;
            animation: fadeIn 0.15s ease;
        }
        .ai-prompt-dropdown-item {
            display: block;
            width: 100%;
            padding: 8px 14px;
            border: none;
            background: none;
            text-align: left;
            font-size: 13px;
            color: #333;
            cursor: pointer;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            transition: background 0.1s;
        }
        .ai-prompt-dropdown-item:hover {
            background: #e3f2fd;
            color: #1565c0;
        }
        .ai-prompt-dropdown-divider {
            height: 1px;
            background: #eee;
            margin: 4px 0;
        }
        .ai-prompt-dropdown-item.open-modal {
            color: #1a73e8;
            font-weight: 500;
        }

        /* ========== 右下角通知气泡 ========== */
        .ai-notify-bubble {
            position: fixed;
            bottom: 24px;
            right: 24px;
            z-index: 99998;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: linear-gradient(135deg, #1a73e8, #4285f4);
            color: #fff;
            cursor: pointer;
            box-shadow: 0 4px 16px rgba(26,115,232,0.4);
            transition: all 0.25s;
            user-select: none;
        }
        .ai-notify-bubble:hover {
            transform: scale(1.08);
            box-shadow: 0 6px 24px rgba(26,115,232,0.5);
        }
        .ai-notify-bubble.has-unread {
            animation: bubblePulse 2s ease infinite;
        }
        .ai-notify-bubble.hidden {
            display: none;
        }
        .ai-notify-bubble-icon {
            font-size: 22px;
            line-height: 1;
        }
        .ai-notify-badge {
            position: absolute;
            top: -4px;
            right: -4px;
            min-width: 20px;
            height: 20px;
            background: #d32f2f;
            color: #fff;
            border-radius: 10px;
            font-size: 11px;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 5px;
            box-shadow: 0 2px 6px rgba(211,47,47,0.4);
        }
        .ai-notify-badge.empty {
            display: none;
        }
        .ai-notify-running {
            position: absolute;
            bottom: -2px;
            left: -2px;
            width: 16px;
            height: 16px;
            border: 2px solid #fff;
            border-radius: 50%;
            background: #ff9800;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .ai-notify-running.empty {
            display: none;
        }
        .ai-notify-running-spinner {
            width: 8px;
            height: 8px;
            border: 1.5px solid rgba(255,255,255,0.3);
            border-top-color: #fff;
            border-radius: 50%;
            animation: spin 0.7s linear infinite;
        }
        @keyframes bubblePulse {
            0%, 100% { box-shadow: 0 4px 16px rgba(26,115,232,0.4); }
            50% { box-shadow: 0 4px 24px rgba(26,115,232,0.65); }
        }

        /* ========== 气泡展开面板 ========== */
        .ai-notify-panel {
            position: fixed;
            bottom: 80px;
            right: 24px;
            width: 380px;
            max-height: 480px;
            background: #fff;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            z-index: 99999;
            display: none;
            flex-direction: column;
            overflow: hidden;
            animation: slideUp 0.2s ease;
        }
        .ai-notify-panel.open {
            display: flex;
        }
        .ai-notify-panel-header {
            padding: 14px 16px;
            border-bottom: 1px solid #eee;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-shrink: 0;
        }
        .ai-notify-panel-title {
            font-size: 15px;
            font-weight: 600;
            color: #333;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .ai-notify-panel-actions {
            display: flex;
            gap: 8px;
        }
        .ai-notify-panel-btn {
            background: none;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 4px 10px;
            font-size: 11px;
            cursor: pointer;
            color: #666;
        }
        .ai-notify-panel-btn:hover {
            background: #f5f5f5;
            border-color: #999;
        }
        .ai-notify-panel-btn.clear {
            color: #d32f2f;
            border-color: #eaadad;
        }
        .ai-notify-panel-btn.clear:hover {
            background: #ffebee;
        }
        .ai-notify-panel-list {
            flex: 1;
            overflow-y: auto;
            padding: 8px;
        }
        .ai-notify-panel-empty {
            padding: 32px 16px;
            text-align: center;
            color: #999;
            font-size: 13px;
        }

        /* 面板中的任务卡片 */
        .ai-notify-task {
            border: 1px solid #e8e8e8;
            border-radius: 8px;
            margin-bottom: 8px;
            overflow: hidden;
            transition: all 0.15s;
        }
        .ai-notify-task:last-child {
            margin-bottom: 0;
        }
        .ai-notify-task.unread {
            border-color: #90caf9;
            background: #f8fbff;
        }
        .ai-notify-task-header {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 10px 12px;
            cursor: pointer;
        }
        .ai-notify-task-header:hover {
            background: #f8f9fa;
        }
        .ai-notify-task-status {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            flex-shrink: 0;
        }
        .ai-notify-task-status.running {
            background: #ff9800;
            animation: bubblePulse 1.5s ease infinite;
        }
        .ai-notify-task-status.done {
            background: #4caf50;
        }
        .ai-notify-task-status.error {
            background: #d32f2f;
        }
        .ai-notify-task-info {
            flex: 1;
            min-width: 0;
        }
        .ai-notify-task-prompt {
            font-size: 12px;
            font-weight: 500;
            color: #333;
            margin-bottom: 2px;
        }
        .ai-notify-task-preview {
            font-size: 11px;
            color: #999;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .ai-notify-task-time {
            font-size: 10px;
            color: #bbb;
            flex-shrink: 0;
        }
        .ai-notify-task-body {
            display: none;
            padding: 0 12px 10px;
            border-top: 1px solid #f0f0f0;
        }
        .ai-notify-task.expanded .ai-notify-task-body {
            display: block;
        }
        .ai-notify-task-result {
            font-size: 12px;
            line-height: 1.6;
            color: #333;
            max-height: 200px;
            overflow-y: auto;
            padding-top: 8px;
        }
        .ai-notify-task-actions {
            display: flex;
            gap: 6px;
            padding-top: 8px;
        }
        .ai-notify-task-action {
            padding: 3px 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            background: #fff;
            font-size: 11px;
            cursor: pointer;
            color: #666;
        }
        .ai-notify-task-action:hover {
            background: #f5f5f5;
        }
        .ai-notify-task-action.view {
            border-color: #1a73e8;
            color: #1a73e8;
        }
        .ai-notify-task-action.view:hover {
            background: #e3f2fd;
        }
        .ai-notify-task-action.del {
            border-color: #eaadad;
            color: #d32f2f;
        }
        .ai-notify-task-action.del:hover {
            background: #ffebee;
        }
    `;
    GM_addStyle(styles);

    // ========== API Provider 定义 ==========
    // OpenAI 兼容协议覆盖所有走 /chat/completions 的 API（包括 OpenAI 官方/各类代理/
    // Anthropic 与 Gemini 的官方兼容端点等），Anthropic / Gemini 仅在用官方原生协议时使用。
    const PROVIDERS = {
        OPENAI: 'openai',
        ANTHROPIC: 'anthropic',
        GEMINI: 'gemini'
    };

    // Provider 配置
    const PROVIDER_CONFIGS = {
        [PROVIDERS.OPENAI]: {
            name: 'OpenAI 兼容',
            defaultBaseUrl: 'https://api.openai.com/v1',
            endpoint: '/chat/completions',
            defaultModel: 'gpt-4o-mini',
            authType: 'bearer',
            supportsStream: true,
            supportsSystemPrompt: true
        },
        [PROVIDERS.ANTHROPIC]: {
            name: 'Anthropic Claude (原生)',
            defaultBaseUrl: 'https://api.anthropic.com/v1',
            endpoint: '/messages',
            defaultModel: 'claude-haiku-4-5-20251001',
            authType: 'api-key',
            supportsStream: true,
            supportsSystemPrompt: true,
            extraHeaders: { 'anthropic-version': '2023-06-01' }
        },
        [PROVIDERS.GEMINI]: {
            name: 'Google Gemini (原生)',
            defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',
            endpoint: '/models/{model}:generateContent',
            defaultModel: 'gemini-2.5-flash',
            authType: 'api-key-header',
            supportsStream: true,
            supportsSystemPrompt: false
        }
    };

    // 规范化用户填写的 Base URL：
    //   1. 去掉尾部多余斜杠
    //   2. 若用户误把「完整端点」也填进了 Base URL（如 .../v1/chat/completions），
    //      剥离掉端点段，避免与下方 buildRequest 重复拼接导致 404。
    // 注意：不会自动补 /v1 —— 各家服务版本段习惯不同（/v1、/v1beta、无版本段都有），
    //      由用户按「请求 URL 预览」自行确认即可。
    function normalizeBaseUrl(provider, baseUrl) {
        let url = (baseUrl || '').trim().replace(/\/+$/, '');
        if (provider === PROVIDERS.OPENAI) {
            url = url.replace(/\/chat\/completions$/, '');
        } else if (provider === PROVIDERS.ANTHROPIC) {
            url = url.replace(/\/messages$/, '');
        } else if (provider === PROVIDERS.GEMINI) {
            url = url.replace(/\/models\/[^/]*:generateContent.*$/, '');
        }
        return url;
    }

    // Provider 适配器
    // 约定:
    //   parseStreamChunk(line)  → { content?: string, reasoning?: string } | null
    //   parseResponse(data)     → { content: string, reasoning?: string }
    // 这样推理模型（GLM-5.x / DeepSeek-R1 / Qwen-QwQ 等）的 reasoning_content 字段能被完整接收
    const ProviderAdapters = {
        // OpenAI 兼容适配器（OpenAI / DeepSeek / 智谱 / Qwen / SiliconFlow / 各类代理...）
        [PROVIDERS.OPENAI]: {
            buildRequest(config, model, prompt, stream = false) {
                // o 系列(o1/o3/o4…) 与 gpt-5 推理系列：要求用 max_completion_tokens，且不接受自定义 temperature；
                // 但 gpt-5-chat（非推理对话款）与其它模型（DeepSeek/智谱/Qwen/各类兼容网关）沿用 max_tokens + temperature。
                // 判定对照 litellm gpt_5_transformation（排除 gpt-5-chat 直系），并先剥离 "openai/" 之类前缀。
                const modelName = (model || '').split('/').pop();
                const isReasoning = /^o\d/i.test(modelName) ||
                    (/gpt-5/i.test(modelName) && !/^gpt-5-chat/i.test(modelName));
                return {
                    url: normalizeBaseUrl(PROVIDERS.OPENAI, config.baseUrl) + '/chat/completions',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer ' + config.apiKey
                    },
                    body: {
                        model,
                        messages: [{ role: 'user', content: prompt }],
                        ...(isReasoning
                            ? { max_completion_tokens: 8192 }
                            : { temperature: 0.7, max_tokens: 8192 }),
                        ...(stream ? { stream: true } : {})
                    }
                };
            },
            parseResponse(data) {
                const message = data.choices?.[0]?.message || {};
                return {
                    content: message.content || '',
                    // reasoning_content（DeepSeek 等）或 reasoning（部分兼容网关 / GLM）
                    reasoning: message.reasoning_content || message.reasoning || ''
                };
            },
            parseStreamChunk(line) {
                // 兼容 'data: ' 与无空格 'data:'（部分网关不带空格，依据 litellm streaming_handler）
                if (!line.startsWith('data:')) return null;
                const raw = line.slice(line.startsWith('data: ') ? 6 : 5).trim();
                if (!raw || raw === '[DONE]') return null;
                try {
                    const chunk = JSON.parse(raw);
                    const delta = chunk.choices?.[0]?.delta;
                    if (!delta) return null;
                    const out = {};
                    if (delta.content) out.content = delta.content;
                    // 思考字段：reasoning_content（DeepSeek 等）或 reasoning（部分网关 / GLM）
                    const rc = delta.reasoning_content ?? delta.reasoning;
                    if (rc) out.reasoning = rc;
                    return (out.content || out.reasoning) ? out : null;
                } catch (e) { return null; }
            }
        },

        // Anthropic Claude 适配器（原生 Messages API）
        [PROVIDERS.ANTHROPIC]: {
            buildRequest(config, model, prompt, stream = false) {
                const headers = {
                    'Content-Type': 'application/json',
                    'x-api-key': config.apiKey,
                    'anthropic-version': '2023-06-01'
                };
                // 模型名带 1M 标记（如 claude-opus-4-8[1M]，部分中转用此后缀路由 1M 上下文通道）时，
                // 自动附加 1M 上下文 beta header，否则上游/中转会因「未启用 1m 上下文」报 400。
                if (/\[1m\]/i.test(model)) {
                    headers['anthropic-beta'] = 'context-1m-2025-08-07';
                }
                return {
                    url: normalizeBaseUrl(PROVIDERS.ANTHROPIC, config.baseUrl) + '/messages',
                    headers,
                    body: {
                        model,
                        messages: [{ role: 'user', content: prompt }],
                        temperature: 0.7,
                        max_tokens: 8192,
                        ...(stream ? { stream: true } : {})
                    }
                };
            },
            parseResponse(data) {
                // Anthropic content 是数组,可能包含 text / thinking 两种块
                const blocks = data.content || [];
                let content = '';
                let reasoning = '';
                blocks.forEach(b => {
                    if (b.type === 'text' && b.text) content += b.text;
                    if (b.type === 'thinking' && b.thinking) reasoning += b.thinking;
                });
                return { content, reasoning };
            },
            parseStreamChunk(line) {
                // Anthropic SSE 格式:
                //   text_delta:     {"type":"content_block_delta","delta":{"type":"text_delta","text":"..."}}
                //   thinking_delta: {"type":"content_block_delta","delta":{"type":"thinking_delta","thinking":"..."}}
                if (!line.startsWith('data:')) return null;
                const raw = line.slice(line.startsWith('data: ') ? 6 : 5).trim();
                if (!raw || raw === '[DONE]') return null;
                try {
                    const chunk = JSON.parse(raw);
                    if (chunk.type === 'content_block_delta') {
                        const delta = chunk.delta || {};
                        if (delta.type === 'text_delta' && delta.text) {
                            return { content: delta.text };
                        }
                        if (delta.type === 'thinking_delta' && delta.thinking) {
                            return { reasoning: delta.thinking };
                        }
                    }
                    if (chunk.type === 'message_stop') return null;
                } catch (e) { return null; }
                return null;
            }
        },

        // Google Gemini 适配器（原生 generateContent / streamGenerateContent）
        [PROVIDERS.GEMINI]: {
            buildRequest(config, model, prompt, stream = false) {
                const baseUrl = normalizeBaseUrl(PROVIDERS.GEMINI, config.baseUrl);
                // 流式用 :streamGenerateContent?alt=sse；鉴权改用 x-goog-api-key 请求头，
                // 避免 API Key 出现在 URL（调试面板 / 日志）中。
                const method = stream ? 'streamGenerateContent' : 'generateContent';
                const query = stream ? '?alt=sse' : '';
                return {
                    url: `${baseUrl}/models/${model}:${method}${query}`,
                    headers: {
                        'Content-Type': 'application/json',
                        'x-goog-api-key': config.apiKey
                    },
                    body: {
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig: { temperature: 0.7, maxOutputTokens: 8192 }
                    }
                };
            },
            parseResponse(data) {
                // 合并所有 parts 的 text（模型偶尔在一个响应里输出多段，依据 litellm get_assistant_content_message）
                const parts = data.candidates?.[0]?.content?.parts || [];
                return { content: parts.map(p => p.text || '').join('') };
            },
            // 流式 SSE：每行形如 data: {GenerateContentResponse}，取本块新增文本（上层累加）
            parseStreamChunk(line) {
                if (!line.startsWith('data:')) return null;
                const raw = line.slice(5).trim();
                if (!raw || raw === '[DONE]') return null;
                try {
                    const chunk = JSON.parse(raw);
                    const parts = chunk.candidates?.[0]?.content?.parts || [];
                    const text = parts.map(p => p.text || '').join('');
                    return text ? { content: text } : null;
                } catch (e) { return null; }
            }
        }
    };

    // 获取 Provider 适配器
    function getProviderAdapter(provider) {
        return ProviderAdapters[provider] || ProviderAdapters[PROVIDERS.OPENAI];
    }

    // ========== 默认提示词 ==========
    const DEFAULT_PROMPTS = [
        {
            id: 'default_explain',
            name: '通俗解释',
            content: '请对以下内容进行通俗易懂的解释，让普通用户也能理解：\n\n{content}',
            editable: true,
            isDefault: true
        },
        {
            id: 'default_summary',
            name: '内容摘要',
            content: '请对以下内容进行简洁的摘要（200字以内）：\n\n{content}',
            editable: true,
            isDefault: true
        },
        {
            id: 'default_keypoints',
            name: '提取要点',
            content: '请从以下内容中提取关键要点，用列表形式呈现：\n\n{content}',
            editable: true,
            isDefault: true
        },
        {
            id: 'default_translate',
            name: '翻译成中文',
            content: '请将以下内容翻译成中文（如果已是中文则进行润色）：\n\n{content}',
            editable: true,
            isDefault: true
        },
        {
            id: 'default_objective',
            name: '客观中立评判',
            content: '请以客观中立的立场对以下内容进行评判分析：\n\n1. 指出文中的事实陈述与观点表达\n2. 分析论证的逻辑是否严密\n3. 指出可能存在的偏见或片面性\n4. 列出支持和反对的论据\n5. 给出综合评价\n\n内容如下：\n\n{content}',
            editable: true,
            isDefault: true
        }
    ];

    // 原始默认提示词（用于还原）
    const ORIGINAL_DEFAULT_PROMPTS = JSON.parse(JSON.stringify(DEFAULT_PROMPTS));

    let checkbox;
    let processedItems = new WeakSet();
    let buttonUpdateInterval = null;

    // 设置面板元素引用
    let settingsPanel = null;
    let promptSelect = null;

    // 定义知乎顶部导航栏的高度（像素）
    const NAVBAR_HEIGHT = 60;

    /**
     * 移除元素中的超链接,将链接替换为纯文本
     * @param {HTMLElement} element - 要处理的 HTML 元素
     */
    function removeHyperlinks(element) {
        const links = element.querySelectorAll('a');
        links.forEach(link => {
            const textNode = document.createTextNode(link.textContent);
            link.parentNode.replaceChild(textNode, link);
        });
    }

    /**
     * 为知乎文章列表项创建复制按钮
     * @param {HTMLElement} listItem - 文章列表项元素
     */
    function createCopyButton(listItem) {
        // 检查是否已处理过此元素
        if (processedItems.has(listItem)) {
            return;
        }

        const title = listItem.querySelector('.ContentItem-meta,.ContentItem-title');
        if (!title) return;

        // 再次检查是否已经存在复制按钮（双重保险）
        const existingCopyButton = listItem.querySelector('button[data-zop-copy]');
        if (existingCopyButton) return;

        // 标记为已处理
        processedItems.add(listItem);

        // 创建复制按钮
        const copyButton = document.createElement('button');
        copyButton.textContent = '复制';
        copyButton.style.position = 'absolute';
        copyButton.style.padding = '4px 8px';
        copyButton.style.fontSize = '14px';
        copyButton.style.border = '1px solid #ccc';
        copyButton.style.borderRadius = '4px';
        copyButton.style.cursor = 'pointer';
        copyButton.style.zIndex = '100';
        copyButton.style.backgroundColor = 'white';
        copyButton.setAttribute('data-zop-copy', 'true');

        // 创建导出按钮
        const exportButton = document.createElement('button');
        exportButton.textContent = '导出';
        exportButton.style.position = 'absolute';
        exportButton.style.padding = '4px 8px';
        exportButton.style.fontSize = '14px';
        exportButton.style.border = '1px solid #ccc';
        exportButton.style.borderRadius = '4px';
        exportButton.style.cursor = 'pointer';
        exportButton.style.zIndex = '100';
        exportButton.style.backgroundColor = 'white';
        exportButton.setAttribute('data-zop-export', 'true');

        // 创建AI分析按钮
        const aiButton = document.createElement('button');
        aiButton.textContent = 'AI分析';
        aiButton.style.position = 'absolute';
        aiButton.style.padding = '4px 8px';
        aiButton.style.fontSize = '14px';
        aiButton.style.border = '1px solid #ccc';
        aiButton.style.borderRadius = '4px';
        aiButton.style.cursor = 'pointer';
        aiButton.style.zIndex = '100';
        aiButton.style.backgroundColor = 'white';
        aiButton.setAttribute('data-zop-ai', 'true');

        // 优化按钮位置判断逻辑
        function calculateButtonPosition() {
            const grandParent = listItem.parentElement?.parentElement;
            let leftPosition = '0';

            if (!grandParent) {
                leftPosition = '-50px';
            } else if (grandParent.classList.contains('AnswerItem-hotLanding')) {
                leftPosition = '-100px';
            } else if (grandParent.classList.contains('SearchResult-Card')) {
                leftPosition = '-50px';
            } else if (grandParent.classList.contains('List-item')) {
                leftPosition = '-50px';
            } else if (grandParent.classList.contains('CollectionDetailPageItem-innerContainer')) {
                leftPosition = '170px';
            } else if (grandParent.classList.contains('QuestionAnswer-content')) {
                leftPosition = '170px';
            } else if (grandParent.classList.contains('Feed')) {
                leftPosition = '-50px';
            } else if (grandParent.classList.length === 0) {
                leftPosition = '-50px';
            } else {
                const greatGrandParent = grandParent.parentElement;
                if (greatGrandParent?.classList.contains('Feed')) {
                    leftPosition = '-50px';
                } else {
                    leftPosition = '250px';
                }
            }

            return leftPosition;
        }

        const leftPosition = calculateButtonPosition();
        const posNum = parseInt(leftPosition, 10);

        copyButton.style.left = leftPosition;
        exportButton.style.left = (posNum - 50) + 'px';
        aiButton.style.left = (posNum - 115) + 'px';

        // 为元素生成唯一ID
        if (!listItem.id) {
            listItem.id = 'zhihu-item-' + Math.random().toString(36).substr(2, 9);
        }

        // 存储按钮信息用于位置跟踪
        if (!window.zhihuCopyButtons) {
            window.zhihuCopyButtons = new Map();
        }
        window.zhihuCopyButtons.set(listItem.id, {
            copyButton: copyButton,
            exportButton: exportButton,
            aiButton: aiButton,
            listItem: listItem
        });

        // 复制按钮点击事件
        const copyBtnDefaultLabel = copyButton.textContent;
        copyButton.addEventListener('click', async function(e) {
            e.stopPropagation();
            e.preventDefault();

            const richContent = listItem.querySelector('.RichContent');
            if (!richContent) return;
            if (copyButton.disabled) return;

            // 即时反馈：禁用按钮 + 文字提示，避免无反馈时用户反复点击
            copyButton.disabled = true;
            copyButton.textContent = '复制中…';

            try {
                // 展开完整内容（轮询等待，展开完成即继续，不再固定空等）
                const readMoreButton = richContent.querySelector('.ContentItem-more,.ContentItem-expandButton,.Button.ContentItem-more');
                if (readMoreButton && readMoreButton.offsetParent !== null) {
                    readMoreButton.click();
                    await waitForExpand(richContent, readMoreButton);
                }

                // 等待图片加载
                await waitForImages(richContent);

                // 克隆并处理内容
                const richContentClone = richContent.cloneNode(true);
                removeHyperlinks(richContentClone);

                // 移除不需要的元素
                const removeSelectors = [
                    '.ContentItem-time',
                    '.ContentItem-actions',
                    '.RichContent-actions',
                    '.ContentItem-expandButton'
                ];
                removeSelectors.forEach(selector => {
                    richContentClone.querySelectorAll(selector).forEach(el => el.remove());
                });

                let content = '';
                const elements = richContentClone.querySelectorAll('p, h1, h2, h3, h4, h5, h6, figcaption, li, figure, blockquote, a, pre, code');
                const processedImages = new Set();

                elements.forEach(function(element) {
                    if (element.tagName === 'LI') {
                        content += `<p>${element.textContent}</p>`;
                    } else if (element.tagName === 'FIGURE') {
                        const img = element.querySelector('img');
                        if (img) {
                            const imgSrc = img.getAttribute('data-actualsrc') || img.getAttribute('data-original') || img.getAttribute('src');
                            if (imgSrc && !processedImages.has(imgSrc)) {
                                content += `<p><img src="${imgSrc}" alt="${img.alt || ''}"></p>`;
                                processedImages.add(imgSrc);
                            }
                        }
                    } else {
                        const imgs = element.querySelectorAll('img');
                        imgs.forEach(img => img.remove());
                        content += element.outerHTML;
                    }
                });

                // 处理复制内容
                if (checkbox && checkbox.checked) {
                    // 包含图片：提供HTML和纯文本
                    const htmlContent = content;
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = content;
                    tempDiv.querySelectorAll('img').forEach(img => img.remove());

                    let textContent = '';
                    tempDiv.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, blockquote, a, pre').forEach(element => {
                        textContent += element.textContent.trim() + '\n\n';
                    });
                    textContent = textContent.replace(/\n{3,}/g, '\n\n').trim();

                    await navigator.clipboard.write([
                        new ClipboardItem({
                            'text/html': new Blob([htmlContent], { type: 'text/html' }),
                            'text/plain': new Blob([textContent], { type: 'text/plain' })
                        })
                    ]);
                } else {
                    // 仅文本
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = content;
                    tempDiv.querySelectorAll('img').forEach(img => img.remove());

                    let textContent = '';
                    tempDiv.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, blockquote, a, pre').forEach(element => {
                        textContent += element.textContent.trim() + '\n\n';
                    });
                    textContent = textContent.replace(/\n{3,}/g, '\n\n').trim();

                    await navigator.clipboard.writeText(textContent);
                }

                copyButton.textContent = '已复制 ✓';
                showSuccessMessage('文章已复制到剪贴板');
                setTimeout(() => { copyButton.textContent = copyBtnDefaultLabel; }, 1200);
            } catch (err) {
                console.error('[知乎复制] 失败:', err);
                copyButton.textContent = copyBtnDefaultLabel;
                showSuccessMessage('复制失败：' + (err && err.message ? err.message : '请重试'), true);
            } finally {
                copyButton.disabled = false;
            }
        });

        // AI分析按钮点击事件（打开完整弹窗）
        aiButton.addEventListener('click', async function(e) {
            e.stopPropagation();
            e.preventDefault();
            closePromptDropdown();
            await handleAIAnalysis(listItem, aiButton);
        });

        // 悬停显示提示词下拉框
        let dropdownShowTimer = null;
        aiButton.addEventListener('mouseenter', function(e) {
            clearTimeout(dropdownShowTimer);
            clearTimeout(dropdownCloseTimer);
            dropdownShowTimer = setTimeout(() => showPromptDropdown(aiButton, listItem), 200);
        });
        aiButton.addEventListener('mouseleave', function() {
            clearTimeout(dropdownShowTimer);
            dropdownCloseTimer = setTimeout(closePromptDropdown, 300);
        });

        // 导出按钮点击事件
        exportButton.addEventListener('click', async function(e) {
            e.stopPropagation();
            e.preventDefault();

            if (this.disabled) return;
            this.disabled = true;

            const richContent = listItem.querySelector('.RichContent');
            if (!richContent) {
                this.disabled = false;
                return;
            }

            try {
                // 展开内容
                const readMoreButton = richContent.querySelector('.ContentItem-more,.ContentItem-expandButton,.Button.ContentItem-more');
                if (readMoreButton && readMoreButton.offsetParent !== null) {
                    readMoreButton.click();
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }

                // 创建导出容器
                const container = document.createElement('div');
                const containerId = 'zhihu-export-container-' + Date.now();
                container.id = containerId;
                container.style.cssText = `
                    padding: 20px;
                    background-color: white;
                    width: 700px;
                    max-width: 700px;
                    position: fixed;
                    left: -9999px;
                    top: 0;
                `;

                const richContentClone = richContent.cloneNode(true);

                // 清理不需要的元素
                const removeSelectors = [
                    '.ContentItem-time',
                    '.ContentItem-actions',
                    '.RichContent-actions',
                    '.ContentItem-expandButton'
                ];
                removeSelectors.forEach(selector => {
                    richContentClone.querySelectorAll(selector).forEach(el => el.remove());
                });

                const mainContent = richContentClone.querySelector('.RichContent-inner') || richContentClone;
                container.appendChild(mainContent);
                document.body.appendChild(container);

                // 注入强制样式表，覆盖所有可能的透明度设置
                const forceStyleSheet = document.createElement('style');
                forceStyleSheet.textContent = `
                    #${containerId} img,
                    #${containerId} .lazy,
                    #${containerId} .origin_image,
                    #${containerId} .zh-lightbox-thumb,
                    #${containerId} figure,
                    #${containerId} figure div,
                    #${containerId} figure img {
                        opacity: 1 !important;
                        visibility: visible !important;
                        filter: none !important;
                        -webkit-filter: none !important;
                        transform: none !important;
                        transition: none !important;
                    }
                `;
                container.appendChild(forceStyleSheet);

                // 第一次修复图片透明度
                fixImageOpacity(container);

                // 等待图片加载
                await waitForImagesForExport(container);

                // 第二次修复图片透明度（确保加载后样式正确）
                fixImageOpacity(container);

                // 额外等待确保样式应用
                await new Promise(resolve => setTimeout(resolve, 200));

                // 处理颜色
                replaceOklchColors(container);

                // 最终确认图片透明度
                fixImageOpacity(container);

                // 生成图片
                const canvas = await html2canvas(container, {
                    allowTaint: true,
                    useCORS: true,
                    scale: 2,
                    backgroundColor: '#ffffff',
                    imageTimeout: 15000,
                    logging: false,
                    onclone: function(clonedDoc) {
                        const clonedContainer = clonedDoc.getElementById(containerId);
                        if (clonedContainer) {
                            fixImageOpacity(clonedContainer);
                        }
                    }
                });

                canvas.toBlob(function(blob) {
                    if (!blob) {
                        showSuccessMessage('导出失败：图片生成失败（内容可能过大）', true);
                        return;
                    }
                    navigator.clipboard.write([
                        new ClipboardItem({ 'image/png': blob })
                    ]).then(() => {
                        showSuccessMessage('内容已导出为图片并复制到剪贴板');
                    }).catch((err) => {
                        console.error('导出复制失败:', err);
                        showSuccessMessage('图片已生成，但复制到剪贴板失败，请检查浏览器剪贴板权限', true);
                    });
                }, 'image/png', 1.0);

                document.body.removeChild(container);
            } catch (error) {
                console.error('导出失败:', error);
                showSuccessMessage('导出失败，请重试', true);
            } finally {
                this.disabled = false;
            }
        });

        // 添加按钮到页面
        title.parentNode.insertBefore(copyButton, title);
        title.parentNode.insertBefore(exportButton, title);
        title.parentNode.insertBefore(aiButton, title);
    }

    /**
     * 处理oklch颜色问题
     */
    function replaceOklchColors(element) {
        const allElements = element.querySelectorAll('*');
        allElements.forEach(el => {
            if (el.style) {
                ['color', 'backgroundColor', 'borderColor', 'fill'].forEach(prop => {
                    try {
                        const value = el.style[prop];
                        if (value && typeof value === 'string' && value.includes('oklch')) {
                            el.style[prop] = '#333';
                        }
                    } catch (e) {}
                });
            }
            if (el.tagName === 'SVG' || el.tagName === 'PATH') {
                if (el.getAttribute('fill') === 'currentColor') {
                    el.setAttribute('fill', '#333');
                }
            }
        });
    }

    /**
     * 导出内容为图片并复制到剪贴板
     * @param {HTMLElement} contentElement - 要导出的内容元素
     */
    async function exportToClipboard(contentElement) {
        const containerId = 'ai-export-container-' + Date.now();

        // 创建导出容器
        const container = document.createElement('div');
        container.id = containerId;
        container.style.cssText = `
            position: fixed;
            left: -9999px;
            top: 0;
            width: 700px;
            padding: 40px;
            background: white;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            font-size: 15px;
            line-height: 1.6;
            color: #333;
            z-index: -1;
        `;

        // 克隆内容
        const contentClone = contentElement.cloneNode(true);

        // 处理 markdown 内容样式
        contentClone.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(h => {
            h.style.marginTop = '20px';
            h.style.marginBottom = '10px';
            h.style.fontWeight = '600';
        });
        contentClone.querySelectorAll('p').forEach(p => {
            p.style.margin = '10px 0';
        });
        contentClone.querySelectorAll('ul, ol').forEach(list => {
            list.style.paddingLeft = '20px';
            list.style.margin = '10px 0';
        });
        contentClone.querySelectorAll('li').forEach(li => {
            li.style.margin = '5px 0';
        });
        contentClone.querySelectorAll('blockquote').forEach(bq => {
            bq.style.borderLeft = '4px solid #1a73e8';
            bq.style.paddingLeft = '15px';
            bq.style.margin = '10px 0';
            bq.style.color = '#666';
        });
        contentClone.querySelectorAll('code').forEach(code => {
            code.style.background = '#f5f5f5';
            code.style.padding = '2px 6px';
            code.style.borderRadius = '3px';
            code.style.fontSize = '14px';
        });
        contentClone.querySelectorAll('pre').forEach(pre => {
            pre.style.background = '#f5f5f5';
            pre.style.padding = '15px';
            pre.style.borderRadius = '6px';
            pre.style.overflow = 'auto';
        });
        contentClone.querySelectorAll('a').forEach(a => {
            a.style.color = '#1a73e8';
            a.style.textDecoration = 'none';
        });

        container.appendChild(contentClone);
        document.body.appendChild(container);

        try {
            const canvas = await html2canvas(container, {
                allowTaint: true,
                useCORS: true,
                scale: 2,
                backgroundColor: '#ffffff',
                logging: false
            });

            canvas.toBlob(function(blob) {
                navigator.clipboard.write([
                    new ClipboardItem({ 'image/png': blob })
                ]);
                showSuccessMessage('已导出为图片并复制到剪贴板');
            }, 'image/png', 1.0);
        } catch (error) {
            console.error('导出失败:', error);
            showSuccessMessage('导出失败，请重试', true);
        } finally {
            document.body.removeChild(container);
        }
    }

    /**
     * 修复图片透明度问题（针对知乎图片结构优化）
     * @param {HTMLElement} container - 包含图片的容器元素
     */
    function fixImageOpacity(container) {
        // 1. 处理所有图片
        const images = container.querySelectorAll('img');

        images.forEach(img => {
            // 获取真实图片源（按优先级尝试）
            const actualSrc = img.getAttribute('data-actualsrc') ||
                             img.getAttribute('data-original') ||
                             img.getAttribute('data-src') ||
                             img.src;

            if (actualSrc && !actualSrc.includes('data:image')) {
                img.src = actualSrc;
            }

            // 移除所有类（最彻底的方式）
            img.className = '';

            // 移除懒加载相关属性
            img.removeAttribute('data-lazy-status');
            img.removeAttribute('srcset');
            img.removeAttribute('data-default-watermark-src');
            img.removeAttribute('loading');
            img.removeAttribute('data-original-xiu');

            // 强制设置内联样式（使用 setProperty 确保 !important 生效）
            img.style.setProperty('opacity', '1', 'important');
            img.style.setProperty('filter', 'none', 'important');
            img.style.setProperty('visibility', 'visible', 'important');
            img.style.setProperty('display', 'inline-block', 'important');
            img.style.setProperty('max-width', '100%', 'important');
            img.style.setProperty('height', 'auto', 'important');
            img.style.setProperty('transform', 'none', 'important');
            img.style.setProperty('transition', 'none', 'important');
            img.style.setProperty('-webkit-filter', 'none', 'important');
        });

        // 2. 处理 figure 元素及其内部 div
        const figures = container.querySelectorAll('figure');
        figures.forEach(figure => {
            figure.style.setProperty('opacity', '1', 'important');
            figure.style.setProperty('visibility', 'visible', 'important');
            figure.classList.remove('lazy');

            // 处理 figure 内的所有 div
            figure.querySelectorAll('div').forEach(div => {
                div.style.setProperty('opacity', '1', 'important');
                div.style.setProperty('visibility', 'visible', 'important');
            });
        });

        // 3. 移除 noscript 元素（避免重复内容）
        container.querySelectorAll('noscript').forEach(ns => ns.remove());

        // 4. 遍历所有元素，移除可能的透明度继承
        const allElements = container.querySelectorAll('*');
        allElements.forEach(el => {
            const computedStyle = window.getComputedStyle(el);
            const opacity = parseFloat(computedStyle.opacity);

            // 如果元素透明度小于1，强制设为1
            if (opacity < 1) {
                el.style.setProperty('opacity', '1', 'important');
            }
        });
    }

    /**
     * 等待图片加载（导出版本）
     * @param {HTMLElement} element - 包含图片的元素
     * @returns {Promise} - 所有图片加载完成的Promise
     */
    function waitForImagesForExport(element) {
        const images = element.querySelectorAll('img');

        // 预处理所有图片
        images.forEach(img => {
            // 获取真实图片源
            const actualSrc = img.getAttribute('data-actualsrc') ||
                             img.getAttribute('data-original') ||
                             img.getAttribute('data-src') ||
                             img.src;

            if (actualSrc && img.src !== actualSrc && !actualSrc.includes('data:image')) {
                img.src = actualSrc;
            }

            // 彻底清除类名
            img.className = '';

            // 移除懒加载相关属性
            img.removeAttribute('data-lazy-status');
            img.removeAttribute('loading');

            // 强制设置可见样式
            img.style.setProperty('opacity', '1', 'important');
            img.style.setProperty('visibility', 'visible', 'important');
            img.style.setProperty('display', 'inline-block', 'important');
            img.style.setProperty('max-width', '100%', 'important');
            img.style.setProperty('filter', 'none', 'important');
            img.style.setProperty('-webkit-filter', 'none', 'important');
        });

        // 等待所有图片加载完成
        const promises = Array.from(images).map(function(img) {
            if (img.complete && img.naturalHeight !== 0) {
                return Promise.resolve();
            }

            return new Promise(function(resolve) {
                const onLoad = function() {
                    // 加载完成后再次强制设置透明度
                    img.style.setProperty('opacity', '1', 'important');
                    img.style.setProperty('visibility', 'visible', 'important');
                    img.style.setProperty('filter', 'none', 'important');
                    img.className = ''; // 再次清除可能被添加的类
                    resolve();
                };

                img.addEventListener('load', onLoad);
                img.addEventListener('error', resolve);

                // 超时保护
                setTimeout(resolve, 5000);
            });
        });

        return Promise.all(promises);
    }

    /**
     * 等待图片加载
     */
    function waitForImages(element) {
        const images = element.querySelectorAll('img');
        const promises = Array.from(images).map(function(img) {
            if (img.complete) return Promise.resolve();
            return new Promise(function(resolve) {
                // 仅等待加载完成，不修改原图样式（此前的 display:none 会让原网页图片消失）
                img.addEventListener('load', function() {
                    resolve();
                });
                img.addEventListener('error', resolve);
                setTimeout(resolve, 2000);
            });
        });
        return Promise.all(promises);
    }

    /**
     * 等待"展开全文"后内容真正展开（轮询替代固定 sleep）
     * 满足任一条件即返回：展开按钮消失 / 文本变长 / 超时 2s 兜底
     */
    function waitForExpand(richContent, readMoreButton) {
        return new Promise(resolve => {
            const startLen = richContent.textContent.length;
            let waited = 0;
            const timer = setInterval(() => {
                waited += 100;
                const expanded = !readMoreButton || readMoreButton.offsetParent === null;
                const grew = richContent.textContent.length > startLen;
                if (expanded || grew || waited >= 2000) {
                    clearInterval(timer);
                    resolve();
                }
            }, 100);
        });
    }

    // 内嵌 TrendRadar 的 _image/banner-sanframe.webp，避免依赖外部图片服务。
    const SANFRAME_BANNER = 'data:image/webp;base64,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';

    function createSanFrameDetails() {
        const details = document.createElement('details');
        details.className = 'zhihu-sanframe';
        const home = 'https://ocr.sandev.cc/zh/';
        details.innerHTML = `
            <summary>🧩 搭配 SanFrame，把知乎文章存到本地</summary>
            <p class="zhihu-sanframe-usage">
                SanFrame 是作者开发的剪贴板工具。<br>
                在知乎复制的正文、导出的长图，都会<strong>自动保存到本地</strong>。
            </p>
            <a class="zhihu-sanframe-banner" href="${home}" target="_blank" rel="noopener noreferrer">
                <img width="1400" height="300"
                     alt="访问 SanFrame 官网，了解剪贴板与资料管理工作台">
            </a>
            <p class="zhihu-sanframe-intro">
                <strong>拖一拖，零碎内容就能成组。</strong>
                截图、复制的文字和文件随手收在本机，直接拖进笔记、画板或计划。随时回看关联原图，用完一键归档。还可按需接入 AI、跨设备互传。
            </p>
            <div class="zhihu-sanframe-features">
                <span>全部功能免费</span>
                <span>无需账号</span>
                <a href="${home}privacy/" target="_blank" rel="noopener noreferrer">零遥测</a>
            </div>
            <div class="zhihu-sanframe-footer">
                <a href="${home}" target="_blank" rel="noopener noreferrer">了解并下载 SanFrame →</a>
                <span>Windows / macOS</span>
            </div>
        `;

        // 首次展开时才设置图片，解码失败时保留文字和下载入口。
        const banner = details.querySelector('img');
        banner.addEventListener('error', () => banner.parentElement.remove(), { once: true });
        details.addEventListener('toggle', () => {
            if (details.open && !banner.hasAttribute('src')) {
                banner.src = SANFRAME_BANNER;
            }
        });
        return details;
    }

    /**
     * 创建设置区域（左侧悬浮栏）
     */
    function createSettingArea() {
        // 检查是否已存在
        if (document.getElementById('zhihu-sidebar-container')) {
            return document.getElementById('include-image');
        }

        // 创建侧边栏容器
        const sidebarContainer = document.createElement('div');
        sidebarContainer.id = 'zhihu-sidebar-container';
        sidebarContainer.className = 'zhihu-sidebar-container';

        // 创建触发器（可见小标签，点击展开/收起设置栏）
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'zhihu-sidebar-trigger';
        trigger.textContent = '⚙';
        trigger.title = '复制 / AI 设置';
        trigger.setAttribute('aria-label', trigger.title);
        trigger.setAttribute('aria-expanded', 'false');
        trigger.setAttribute('aria-controls', 'zhihu-sidebar-content');
        function setSidebarOpen(open) {
            sidebarContainer.classList.toggle('open', open);
            trigger.setAttribute('aria-expanded', String(open));
        }
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            setSidebarOpen(!sidebarContainer.classList.contains('open'));
        });

        // 常用操作放在第一行，工具介绍独立折叠。
        const content = document.createElement('div');
        content.id = 'zhihu-sidebar-content';
        content.className = 'zhihu-sidebar-content';
        const actions = document.createElement('div');
        actions.className = 'zhihu-sidebar-actions';

        // 包含图片复选框
        checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = 'include-image';
        checkbox.style.marginRight = '5px';

        const label = document.createElement('label');
        label.setAttribute('for', 'include-image');
        label.textContent = '包含图片';
        label.style.cursor = 'pointer';
        label.style.userSelect = 'none';
        label.prepend(checkbox);
        actions.appendChild(label);

        const savedChecked = localStorage.getItem('includeImage');
        checkbox.checked = savedChecked === 'true';

        checkbox.addEventListener('change', function() {
            localStorage.setItem('includeImage', this.checked);
        });

        // AI 设置按钮
        const aiSettingsBtn = document.createElement('button');
        aiSettingsBtn.textContent = 'AI 设置';
        aiSettingsBtn.style.cssText = `
            margin-left: 10px;
            padding: 4px 8px;
            font-size: 12px;
            border: 1px solid #1a73e8;
            border-radius: 4px;
            background: #fff;
            color: #1a73e8;
            cursor: pointer;
        `;
        aiSettingsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            createAISettingsPanel();
        });
        actions.appendChild(aiSettingsBtn);

        // 历史记录按钮
        const historyBtn = document.createElement('button');
        historyBtn.textContent = '历史记录';
        historyBtn.style.cssText = `
            margin-left: 10px;
            padding: 4px 8px;
            font-size: 12px;
            border: 1px solid #4caf50;
            border-radius: 4px;
            background: #fff;
            color: #4caf50;
            cursor: pointer;
        `;
        historyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showHistoryModal();
        });
        actions.appendChild(historyBtn);
        content.append(actions, createSanFrameDetails());

        sidebarContainer.appendChild(trigger);
        sidebarContainer.appendChild(content);
        document.body.appendChild(sidebarContainer);

        // 点击设置栏外部时收起
        document.addEventListener('click', (e) => {
            if (sidebarContainer.classList.contains('open') && !sidebarContainer.contains(e.target)) {
                setSidebarOpen(false);
            }
        });

        return checkbox;
    }

    // ========== AI 分析相关功能 ==========

    // ---------- 多模型管理 ----------

    /**
     * 生成新的模型 ID
     */
    function generateModelId() {
        return 'model_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
    }

    /**
     * 获取所有已保存的模型
     */
    function getModels() {
        const models = GM_getValue('ai_models', null);
        return Array.isArray(models) ? models : [];
    }

    /**
     * 保存模型列表
     */
    function saveModels(models) {
        GM_setValue('ai_models', models);
    }

    /**
     * 获取当前激活的模型 ID
     */
    function getActiveModelId() {
        return GM_getValue('ai_activeModelId', '');
    }

    /**
     * 设置激活的模型 ID
     */
    function setActiveModelId(id) {
        GM_setValue('ai_activeModelId', id || '');
    }

    /**
     * 获取当前激活的模型完整配置
     */
    function getActiveModel() {
        const models = getModels();
        const activeId = getActiveModelId();
        let active = models.find(m => m.id === activeId);
        // 如果激活 ID 失效但列表里有模型，自动选第一个
        if (!active && models.length > 0) {
            active = models[0];
            setActiveModelId(active.id);
        }
        return active || null;
    }

    /**
     * 新增模型，返回新模型对象
     */
    function addModel(modelData) {
        const models = getModels();
        const newModel = {
            id: generateModelId(),
            name: modelData.name || '未命名模型',
            provider: modelData.provider || PROVIDERS.OPENAI,
            baseUrl: modelData.baseUrl || '',
            apiKey: modelData.apiKey || '',
            model: modelData.model || ''
        };
        models.push(newModel);
        saveModels(models);
        // 如果当前没有激活模型，自动激活新增的
        if (!getActiveModelId()) {
            setActiveModelId(newModel.id);
        }
        return newModel;
    }

    /**
     * 更新模型
     */
    function updateModel(id, modelData) {
        const models = getModels();
        const idx = models.findIndex(m => m.id === id);
        if (idx === -1) return null;
        models[idx] = {
            ...models[idx],
            ...modelData,
            id: models[idx].id // 保护 ID 不被覆盖
        };
        saveModels(models);
        return models[idx];
    }

    /**
     * 删除模型
     */
    function deleteModel(id) {
        const models = getModels();
        const filtered = models.filter(m => m.id !== id);
        saveModels(filtered);
        // 如果删的是当前激活的模型，切换到第一个
        if (getActiveModelId() === id) {
            setActiveModelId(filtered.length > 0 ? filtered[0].id : '');
        }
    }

    /**
     * 复制（克隆）模型
     */
    function duplicateModel(id) {
        const models = getModels();
        const source = models.find(m => m.id === id);
        if (!source) return null;
        return addModel({
            name: source.name + ' (副本)',
            provider: source.provider,
            baseUrl: source.baseUrl,
            apiKey: source.apiKey,
            model: source.model
        });
    }

    /**
     * 把不在 PROVIDERS 列表里的 provider 值统一规整成 'openai'
     * 主要场景：v2.10 里的 'custom' provider 现在已合并到 OpenAI 兼容
     * 该函数每次启动都跑，幂等
     */
    function normalizeModelProviders() {
        const validProviders = new Set(Object.values(PROVIDERS));
        const models = getModels();
        let changed = false;
        models.forEach(m => {
            if (!validProviders.has(m.provider)) {
                console.log(`[知乎AI助手] 规整模型 ${m.name} 的 provider '${m.provider}' → 'openai'`);
                m.provider = PROVIDERS.OPENAI;
                changed = true;
            }
        });
        if (changed) saveModels(models);
    }

    /**
     * 从旧版扁平字段迁移到多模型结构（一次性）
     * 检测顺序：
     *   1. 已有 ai_models（即便为空数组），跳过
     *   2. 旧字段有内容 → 转成一个模型
     *   3. 旧字段全空 → 初始化空列表
     */
    function migrateOldConfig() {
        const existing = GM_getValue('ai_models', null);
        if (existing !== null) return; // 已经迁移过

        const oldProvider = GM_getValue('ai_provider', '');
        const oldBaseUrl = GM_getValue('ai_baseUrl', '');
        const oldApiKey = GM_getValue('ai_apiKey', '');
        const oldModel = GM_getValue('ai_model', '');

        if (oldBaseUrl || oldApiKey || oldModel) {
            // 'custom' 已被合并到 OpenAI 兼容
            const validProviders = new Set(Object.values(PROVIDERS));
            const providerKey = validProviders.has(oldProvider) ? oldProvider : PROVIDERS.OPENAI;
            const providerName = PROVIDER_CONFIGS[providerKey]?.name || 'OpenAI 兼容';
            const modelName = `${providerName} - ${oldModel || '默认'}`;
            const migrated = {
                id: generateModelId(),
                name: modelName,
                provider: providerKey,
                baseUrl: oldBaseUrl,
                apiKey: oldApiKey,
                model: oldModel
            };
            saveModels([migrated]);
            setActiveModelId(migrated.id);
            console.log('[知乎AI助手] 已迁移旧版 API 配置到多模型结构');
        } else {
            saveModels([]);
        }
    }

    // ---------- API 配置（兼容旧 API） ----------

    /**
     * 获取存储的 API 配置
     * 注意：provider/baseUrl/apiKey/model 现在从激活模型里读取
     */
    function getApiConfig() {
        const active = getActiveModel();
        return {
            provider: active?.provider || PROVIDERS.OPENAI,
            baseUrl: active?.baseUrl || '',
            apiKey: active?.apiKey || '',
            model: active?.model || '',
            activeModelId: active?.id || '',
            activeModelName: active?.name || '',
            activePromptId: GM_getValue('ai_activePromptId', DEFAULT_PROMPTS[0].id)
        };
    }

    /**
     * 设置 API 配置（仅 activePromptId 和 activeModelId 通过此入口）
     * 其他字段请使用 addModel / updateModel
     */
    function setApiConfig(config) {
        if (config.activePromptId !== undefined) GM_setValue('ai_activePromptId', config.activePromptId);
        if (config.activeModelId !== undefined) setActiveModelId(config.activeModelId);
    }

    /**
     * 获取所有提示词
     */
    function getPrompts() {
        const savedPrompts = GM_getValue('ai_prompts', null);
        if (savedPrompts) {
            // 合并默认提示词（保留用户编辑的，添加新的默认提示词）
            const merged = [...savedPrompts];
            DEFAULT_PROMPTS.forEach(defaultPrompt => {
                if (!merged.find(p => p.id === defaultPrompt.id)) {
                    merged.push(defaultPrompt);
                }
            });
            return merged;
        }
        return [...DEFAULT_PROMPTS];
    }

    /**
     * 保存提示词
     */
    function savePrompts(prompts) {
        GM_setValue('ai_prompts', prompts);
    }

    /**
     * 获取指定提示词
     */
    function getActivePrompt() {
        const prompts = getPrompts();
        const config = getApiConfig();
        const activePrompt = prompts.find(p => p.id === config.activePromptId);
        return activePrompt || prompts[0];
    }

    /**
     * 从回答元素中提取 URL 和 ID
     */
    function extractAnswerId(listItem) {
        // 方式1: 从 data-zop 属性中提取 itemId
        const zopData = listItem.getAttribute('data-zop');
        if (zopData) {
            try {
                // 处理 HTML 转义的引号 " -> "
                const normalized = zopData
                    .replace(/"/g, '"')
                    .replace(/&/g, '&')
                    .replace(/</g, '<')
                    .replace(/>/g, '>');
                const zop = JSON.parse(normalized);
                if (zop.itemId) {
                    return String(zop.itemId);
                }
            } catch (e) {}
        }

        // 方式2: 从 ContentItem-title 内的 meta[itemprop="url"] 提取
        const titleMeta = listItem.querySelector('.ContentItem-title meta[itemprop="url"]');
        if (titleMeta) {
            const url = titleMeta.getAttribute('content');
            if (url) {
                const match = url.match(/\/answer\/(\d+)/);
                if (match) return match[1];
            }
        }

        // 方式3: 从任意 meta[itemprop="url"] 提取（包含 /answer/ 的）
        const metaUrls = listItem.querySelectorAll('meta[itemprop="url"]');
        for (const meta of metaUrls) {
            const url = meta.getAttribute('content');
            if (url && url.includes('/answer/')) {
                const match = url.match(/\/answer\/(\d+)/);
                if (match) return match[1];
            }
        }

        // 方式4: 从标题中的链接提取
        const titleLink = listItem.querySelector('.ContentItem-title a[href*="/answer/"]');
        if (titleLink) {
            const href = titleLink.getAttribute('href');
            const match = href.match(/\/answer\/(\d+)/);
            if (match) return match[1];
        }

        // 方式5: 从 name 属性提取（如果结构是 name="1985849354611867920"）
        const nameAttr = listItem.getAttribute('name');
        if (nameAttr && /^\d+$/.test(nameAttr)) {
            return nameAttr;
        }

        return null;
    }

    /**
     * 检查是否已分析过
     */
    function isAnalyzed(answerId) {
        if (!answerId) return false;
        const analyzed = GM_getValue('ai_analyzed_ids', {});
        return !!analyzed[answerId];
    }

    /**
     * 标记为已分析
     */
    function markAsAnalyzed(answerId, promptId) {
        if (!answerId) return;
        const analyzed = GM_getValue('ai_analyzed_ids', {});
        analyzed[answerId] = {
            timestamp: Date.now(),
            promptId: promptId
        };
        GM_setValue('ai_analyzed_ids', analyzed);
    }

    /**
     * 获取回答内容（纯文本）
     */
    async function getAnswerContent(listItem) {
        const richContent = listItem.querySelector('.RichContent');
        if (!richContent) return '';

        // 展开完整内容
        const readMoreButton = richContent.querySelector('.ContentItem-more,.ContentItem-expandButton,.Button.ContentItem-more');
        if (readMoreButton && readMoreButton.offsetParent !== null) {
            readMoreButton.click();
            await waitForExpand(richContent, readMoreButton);
        }

        // 克隆并处理内容
        const richContentClone = richContent.cloneNode(true);
        removeHyperlinks(richContentClone);

        // 移除不需要的元素
        const removeSelectors = [
            '.ContentItem-time',
            '.ContentItem-actions',
            '.RichContent-actions',
            '.ContentItem-expandButton'
        ];
        removeSelectors.forEach(selector => {
            richContentClone.querySelectorAll(selector).forEach(el => el.remove());
        });

        // 提取纯文本
        let textContent = '';
        richContentClone.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, blockquote, pre, a').forEach(element => {
            textContent += element.textContent.trim() + '\n\n';
        });
        textContent = textContent.replace(/\n{3,}/g, '\n\n').trim();

        return textContent;
    }

    /**
     * 把 headers 中的 Authorization / x-api-key / URL 中的 ?key= 等敏感字段脱敏
     */
    function buildSafeRequestInfo(requestConfig) {
        // 脱敏 URL（Gemini ?key=）
        const safeUrl = requestConfig.url.replace(/([?&])key=[^&]+/g, (_, sep) => `${sep}key=***`);

        // 脱敏 headers
        const safeHeaders = {};
        Object.entries(requestConfig.headers || {}).forEach(([k, v]) => {
            const lower = k.toLowerCase();
            if (lower === 'authorization' && typeof v === 'string') {
                // "Bearer sk-xxxx..." → "Bearer sk-xxx...****"
                const match = v.match(/^(Bearer\s+)(\S+)/i);
                if (match) {
                    safeHeaders[k] = `${match[1]}${maskApiKey(match[2])}`;
                } else {
                    safeHeaders[k] = maskApiKey(v);
                }
            } else if ((lower === 'x-api-key' || lower === 'x-goog-api-key') && typeof v === 'string') {
                safeHeaders[k] = maskApiKey(v);
            } else {
                safeHeaders[k] = v;
            }
        });

        // body 转字符串
        const bodyStr = JSON.stringify(requestConfig.body);
        const bodySize = bodyStr.length;
        // 摘要：前 400 字
        const bodyPreview = bodySize > 400 ? bodyStr.slice(0, 400) + '...' : bodyStr;

        return { safeUrl, safeHeaders, bodyPreview, bodySize, bodyFull: bodyStr };
    }

    /**
     * 调用 AI API
     * @param {string} content - 文章内容
     * @param {string} promptTemplate - 提示词模板
     * @param {object} options - 选项 { stream: boolean, onChunk: function, onStatus: function }
     *   - onStatus(stage, info)  stage: 'preparing' | 'sending' | 'connected' | 'receiving' | 'done' | 'error'
     * @returns {Promise<string>}
     */
    async function callAIApi(content, promptTemplate, options = {}) {
        const config = getApiConfig();
        const provider = config.provider || PROVIDERS.OPENAI;
        const adapter = getProviderAdapter(provider);
        const onStatus = typeof options.onStatus === 'function' ? options.onStatus : () => {};

        if (!config.baseUrl || !config.apiKey || !config.model) {
            const err = new Error('请先配置 API 信息');
            onStatus('error', { errorMessage: err.message });
            throw err;
        }

        const prompt = promptTemplate.replace('{content}', content);

        // 检查是否使用流式
        const useStream = options.stream !== false && PROVIDER_CONFIGS[provider]?.supportsStream;

        // 使用适配器构建请求
        const requestConfig = adapter.buildRequest(config, config.model, prompt, useStream);
        const safeInfo = buildSafeRequestInfo(requestConfig);
        const startTime = Date.now();

        // 阶段 1: 准备完成
        onStatus('preparing', {
            url: safeInfo.safeUrl,
            headers: safeInfo.safeHeaders,
            bodyPreview: safeInfo.bodyPreview,
            bodyFull: safeInfo.bodyFull,
            bodySize: safeInfo.bodySize,
            useStream,
            modelName: config.activeModelName,
            providerName: PROVIDER_CONFIGS[provider]?.name || provider
        });

        // 如果是流式响应，调用流式处理函数
        if (useStream) {
            return callAIApiStream(requestConfig, adapter, options.onChunk, onStatus, startTime, options.onRequest);
        }

        // 非流式响应
        return new Promise((resolve, reject) => {
            onStatus('sending', { elapsedMs: 0 });

            GM_xmlhttpRequest({
                method: 'POST',
                url: requestConfig.url,
                headers: requestConfig.headers,
                data: JSON.stringify(requestConfig.body),
                timeout: 120000,
                onload: function(response) {
                    try {
                        handleAPIError(response);
                        const data = JSON.parse(response.responseText);
                        const parsed = adapter.parseResponse(data) || {};
                        // 兼容老调用约定：返回字符串
                        const content = parsed.content || '';
                        const reasoning = parsed.reasoning || '';
                        // 一次性回吐 content + reasoning 给 onChunk（如果有）
                        if (options.onChunk && (content || reasoning)) {
                            try { options.onChunk(content, reasoning); } catch (e) {}
                        }
                        onStatus('done', {
                            elapsedMs: Date.now() - startTime,
                            receivedChars: (content || reasoning || '').length,
                            httpStatus: response.status,
                            responseText: response.responseText
                        });
                        resolve(content || reasoning);
                    } catch (e) {
                        onStatus('error', {
                            errorMessage: e.message,
                            httpStatus: response.status,
                            elapsedMs: Date.now() - startTime,
                            responseText: response.responseText
                        });
                        reject(e);
                    }
                },
                onerror: function(error) {
                    const msg = '网络请求失败: ' + (error.message || error.error || '未知错误');
                    onStatus('error', { errorMessage: msg, elapsedMs: Date.now() - startTime });
                    reject(new Error(msg));
                },
                ontimeout: function() {
                    onStatus('error', { errorMessage: '请求超时（120 秒未响应）', elapsedMs: Date.now() - startTime });
                    reject(new Error('请求超时'));
                }
            });
        });
    }

    /**
     * 处理 API 错误
     */
    function handleAPIError(response) {
        if (response.status === 401) {
            throw new Error('API Key 无效');
        } else if (response.status === 429) {
            throw new Error('请求过于频繁，请稍后再试');
        } else if (response.status === 403) {
            throw new Error('API Key 无权限');
        } else if (response.status >= 400) {
            // 尝试解析错误消息
            let msg = `API 请求失败: ${response.status}`;
            try {
                const data = JSON.parse(response.responseText);
                msg = data.error?.message || data.message || msg;
            } catch (e) {
                // JSON 解析失败，使用默认消息
            }
            throw new Error(msg);
        }
    }

    /**
     * 调用流式 AI API
     * parseStreamChunk 现在返回 { content?, reasoning? } 对象
     * onChunk(content, reasoning) - 同时回传两个累加值
     */
    function callAIApiStream(requestConfig, adapter, onChunk, onStatus, startTime, onRequest) {
        if (typeof onStatus !== 'function') onStatus = () => {};
        if (typeof startTime !== 'number') startTime = Date.now();

        return new Promise((resolve, reject) => {
            let fullContent = '';
            let fullReasoning = '';
            let processedLength = 0;
            let pendingLine = '';
            let connected = false;

            const applyChunk = (parsed) => {
                if (!parsed) return;
                if (parsed.content) fullContent += parsed.content;
                if (parsed.reasoning) fullReasoning += parsed.reasoning;
                if (onChunk) onChunk(fullContent, fullReasoning);
            };

            let aborted = false;
            onStatus('sending', { elapsedMs: 0 });

            const reqHandle = GM_xmlhttpRequest({
                method: 'POST',
                url: requestConfig.url,
                headers: requestConfig.headers,
                data: JSON.stringify(requestConfig.body),
                timeout: 120000,
                onload: function(response) {
                    if (aborted) return;
                    try {
                        handleAPIError(response);
                        // 补偿：onprogress 可能未触发或遗漏部分数据，
                        // 在 onload 中对 responseText 中尚未处理的部分重新解析
                        const fullText = response.responseText || '';
                        if (fullText.length > processedLength) {
                            const remaining = fullText.slice(processedLength);
                            const combined = pendingLine + remaining;
                            const lines = combined.split('\n');
                            pendingLine = lines.pop() || '';
                            for (const line of lines) {
                                const trimmed = line.trim();
                                if (!trimmed) continue;
                                applyChunk(adapter.parseStreamChunk(trimmed));
                            }
                        }
                        if (pendingLine) {
                            applyChunk(adapter.parseStreamChunk(pendingLine));
                        }
                        onStatus('done', {
                            elapsedMs: Date.now() - startTime,
                            receivedChars: fullContent.length + fullReasoning.length,
                            httpStatus: response.status,
                            responseText: response.responseText
                        });
                        resolve(fullContent || fullReasoning);
                    } catch (e) {
                        onStatus('error', {
                            errorMessage: e.message,
                            httpStatus: response.status,
                            elapsedMs: Date.now() - startTime,
                            responseText: response.responseText
                        });
                        reject(e);
                    }
                },
                onprogress: function(progress) {
                    if (progress.responseText) {
                        // 首次收到响应数据 → 标记 connected
                        if (!connected) {
                            connected = true;
                            onStatus('connected', { elapsedMs: Date.now() - startTime });
                        }

                        // 获取新增的内容（基于已处理的长度）
                        const newContent = progress.responseText.slice(processedLength);
                        processedLength = progress.responseText.length;

                        // 拼接上次未完成的行
                        const combined = pendingLine + newContent;
                        const lines = combined.split('\n');
                        // 保留最后一行（可能不完整）
                        pendingLine = lines.pop() || '';

                        for (const line of lines) {
                            const trimmed = line.trim();
                            if (!trimmed) continue;
                            applyChunk(adapter.parseStreamChunk(trimmed));
                        }

                        // 触发 receiving 状态（带字符数）
                        if (fullContent.length + fullReasoning.length > 0) {
                            onStatus('receiving', {
                                elapsedMs: Date.now() - startTime,
                                receivedChars: fullContent.length + fullReasoning.length
                            });
                        }
                    }
                },
                onerror: function(error) {
                    if (aborted) { reject(new Error('已取消')); return; }
                    const msg = '网络请求失败: ' + (error.message || error.error || '未知错误');
                    onStatus('error', { errorMessage: msg, elapsedMs: Date.now() - startTime });
                    reject(new Error(msg));
                },
                ontimeout: function() {
                    onStatus('error', { errorMessage: '请求超时（120 秒未响应）', elapsedMs: Date.now() - startTime });
                    reject(new Error('请求超时'));
                },
                onabort: function() {
                    aborted = true;
                    onStatus('error', { errorMessage: '已取消', elapsedMs: Date.now() - startTime });
                    reject(new Error('已取消'));
                }
            });

            // 把中断能力暴露给调用方（用于"停止"按钮）
            if (typeof onRequest === 'function') {
                onRequest({
                    abort: () => {
                        aborted = true;
                        try { if (reqHandle && reqHandle.abort) reqHandle.abort(); } catch (e) {}
                    }
                });
            }
        });
    }

    /**
     * 创建一个流式请求状态条 DOM 元素
     */
    function createStreamStatusElement() {
        const wrapper = document.createElement('div');
        wrapper.className = 'ai-stream-status';
        wrapper.dataset.stage = 'preparing';
        wrapper.innerHTML = `
            <div class="ai-stream-status-main">
                <div class="ai-stream-status-icon"><div class="ai-stream-status-spinner"></div></div>
                <div class="ai-stream-status-text">
                    <span class="ai-stream-status-label">准备请求...</span>
                    <span class="ai-stream-status-meta"></span>
                </div>
                <button class="ai-stream-stop-btn" type="button" style="display:none;margin-right:6px;padding:2px 10px;font-size:12px;border:1px solid #e57373;border-radius:4px;background:#fff;color:#d32f2f;cursor:pointer;">停止</button>
                <button class="ai-stream-status-toggle" type="button">▼ 详情</button>
                <button class="ai-stream-copy-btn" type="button">复制请求信息</button>
            </div>
            <div class="ai-stream-details">
                <div class="ai-stream-details-row"><span class="ai-stream-details-label">URL</span><span class="ai-stream-details-value" data-field="url">-</span></div>
                <div class="ai-stream-details-row"><span class="ai-stream-details-label">Method</span><span class="ai-stream-details-value">POST</span></div>
                <div class="ai-stream-details-row"><span class="ai-stream-details-label">Headers</span><span class="ai-stream-details-value" data-field="headers">-</span></div>
                <div class="ai-stream-details-row"><span class="ai-stream-details-label">Body</span><span class="ai-stream-details-value body" data-field="body">-</span></div>
                <div class="ai-stream-details-row" data-field="response-row" style="display:none;">
                    <span class="ai-stream-details-label" style="color:#00695c;">响应</span>
                    <span class="ai-stream-details-value body" data-field="response">-</span>
                </div>
                <div class="ai-stream-details-row" data-field="error-row" style="display:none;">
                    <span class="ai-stream-details-label" style="color:#c62828;">错误</span>
                    <span class="ai-stream-details-value" data-field="error"></span>
                </div>
            </div>
        `;
        const toggleBtn = wrapper.querySelector('.ai-stream-status-toggle');
        const detailsBox = wrapper.querySelector('.ai-stream-details');
        toggleBtn.addEventListener('click', () => {
            const open = detailsBox.classList.toggle('open');
            toggleBtn.textContent = open ? '▲ 收起详情' : '▼ 详情';
        });

        wrapper._debugInfo = {};

        const copyBtn = wrapper.querySelector('.ai-stream-copy-btn');
        copyBtn.addEventListener('click', () => {
            const d = wrapper._debugInfo;
            const bodyJson = d.bodyFull || d.bodyPreview || '-';
            let bodyParams = '';
            try {
                const parsed = JSON.parse(bodyJson);
                const { messages, ...params } = parsed;
                bodyParams = JSON.stringify(params, null, 2);
                const msgContent = messages?.[0]?.content || '';
                bodyParams += `\n\nmessages[0].content (前200字):\n${msgContent.slice(0, 200)}${msgContent.length > 200 ? '...' : ''}\nmessages[0].content 总长度: ${msgContent.length} 字`;
            } catch (e) {
                bodyParams = bodyJson;
            }
            const responseSnippet = d.responseText
                ? (d.responseText.length > 2000 ? d.responseText.slice(0, 2000) + '...(截断)' : d.responseText)
                : '-';
            const lines = [
                '=== API 请求调试信息 ===',
                '',
                `URL: ${d.url || '-'}`,
                `Method: POST`,
                '',
                `Headers:`,
                JSON.stringify(d.headers || {}, null, 2),
                '',
                `请求参数:`,
                bodyParams,
                '',
                `HTTP Status: ${d.httpStatus || '-'}`,
                '',
                `原始响应:`,
                responseSnippet,
                '',
                d.errorMessage ? `错误: ${d.errorMessage}` : ''
            ].filter(Boolean).join('\n');

            navigator.clipboard.writeText(lines).then(() => {
                copyBtn.textContent = '已复制 ✓';
                setTimeout(() => { copyBtn.textContent = '复制请求信息'; }, 2000);
            }).catch(() => {
                const ta = document.createElement('textarea');
                ta.value = lines;
                ta.style.cssText = 'position:fixed;opacity:0;';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
                copyBtn.textContent = '已复制 ✓';
                setTimeout(() => { copyBtn.textContent = '复制请求信息'; }, 2000);
            });
        });

        return wrapper;
    }

    /**
     * 根据 stage / info 更新状态条
     */
    function updateStreamStatusUI(element, stage, info) {
        if (!element) return;
        element.dataset.stage = stage;
        // 请求结束（成功/失败/取消）时隐藏"停止"按钮
        const stopBtnEl = element.querySelector('.ai-stream-stop-btn');
        if (stopBtnEl && (stage === 'done' || stage === 'error')) stopBtnEl.style.display = 'none';
        const labelEl = element.querySelector('.ai-stream-status-label');
        const metaEl = element.querySelector('.ai-stream-status-meta');

        const stageText = {
            preparing: '准备请求...',
            sending: '发送请求中...',
            connected: '已连接，等待响应...',
            receiving: '正在接收数据...',
            done: '✓ 分析完成',
            error: '✗ 请求失败'
        };
        if (labelEl) labelEl.textContent = stageText[stage] || stage;

        const parts = [];
        if (info?.providerName) parts.push(info.providerName);
        if (info?.modelName) parts.push(info.modelName);
        if (typeof info?.bodySize === 'number' && stage === 'preparing') parts.push(`请求体 ${info.bodySize} 字`);
        if (typeof info?.receivedChars === 'number') parts.push(`收 ${info.receivedChars} 字`);
        if (typeof info?.elapsedMs === 'number' && info.elapsedMs > 0) parts.push(`${(info.elapsedMs / 1000).toFixed(1)}s`);
        if (typeof info?.httpStatus === 'number') parts.push(`HTTP ${info.httpStatus}`);
        if (metaEl) metaEl.textContent = parts.join(' · ');

        // 存储调试信息供复制
        if (!element._debugInfo) element._debugInfo = {};
        if (info?.url !== undefined) element._debugInfo.url = info.url;
        if (info?.headers !== undefined) element._debugInfo.headers = info.headers;
        if (info?.bodyPreview !== undefined) element._debugInfo.bodyPreview = info.bodyPreview;
        if (info?.bodyFull !== undefined) element._debugInfo.bodyFull = info.bodyFull;
        if (info?.httpStatus !== undefined) element._debugInfo.httpStatus = info.httpStatus;
        if (info?.responseText !== undefined) element._debugInfo.responseText = info.responseText;
        if (info?.errorMessage !== undefined) element._debugInfo.errorMessage = info.errorMessage;

        // 详情字段
        if (info?.url !== undefined) {
            const f = element.querySelector('[data-field="url"]');
            if (f) f.textContent = info.url;
        }
        if (info?.headers !== undefined) {
            const f = element.querySelector('[data-field="headers"]');
            if (f) f.textContent = JSON.stringify(info.headers, null, 2);
        }
        if (info?.bodyPreview !== undefined) {
            const f = element.querySelector('[data-field="body"]');
            if (f) f.textContent = info.bodyPreview;
        }
        // 显示响应内容
        if (info?.responseText !== undefined && (stage === 'done' || stage === 'error')) {
            const respRow = element.querySelector('[data-field="response-row"]');
            const respVal = element.querySelector('[data-field="response"]');
            if (respRow) respRow.style.display = '';
            if (respVal) {
                const snippet = info.responseText.length > 2000
                    ? info.responseText.slice(0, 2000) + '...(截断)'
                    : info.responseText;
                respVal.textContent = snippet;
            }
        }
        if (stage === 'error') {
            const errRow = element.querySelector('[data-field="error-row"]');
            const errVal = element.querySelector('[data-field="error"]');
            if (errRow) errRow.style.display = '';
            if (errVal && info?.errorMessage) errVal.textContent = info.errorMessage;
            // 出错时自动展开详情，便于排查
            const detailsBox = element.querySelector('.ai-stream-details');
            const toggleBtn = element.querySelector('.ai-stream-status-toggle');
            if (detailsBox && !detailsBox.classList.contains('open')) {
                detailsBox.classList.add('open');
                if (toggleBtn) toggleBtn.textContent = '▲ 收起详情';
            }
        }
    }

    /**
     * 创建一个可折叠的「思考过程」显示框
     * 返回 { element, update(text) }
     */
    function createReasoningBox() {
        const box = document.createElement('div');
        box.className = 'ai-reasoning-box';
        box.innerHTML = `
            <div class="ai-reasoning-header">
                <div class="ai-reasoning-header-info">
                    <span class="ai-reasoning-icon">💭</span>
                    <span>思考过程</span>
                    <span class="ai-reasoning-stats" data-field="stats">0 字</span>
                </div>
                <span class="ai-reasoning-toggle-icon">▼</span>
            </div>
            <div class="ai-reasoning-body" data-field="body"></div>
        `;
        const header = box.querySelector('.ai-reasoning-header');
        header.addEventListener('click', () => box.classList.toggle('expanded'));

        const bodyEl = box.querySelector('[data-field="body"]');
        const statsEl = box.querySelector('[data-field="stats"]');

        return {
            element: box,
            update(text) {
                if (!text) return;
                bodyEl.textContent = text;
                statsEl.textContent = `${text.length} 字`;
                // 接收过程中自动滚到底部
                bodyEl.scrollTop = bodyEl.scrollHeight;
            }
        };
    }

    /**
     * 创建并显示 AI 分析弹窗（首次分析时使用）
     */
    function showAIModal(content, answerId) {
        // 移除已存在的弹窗
        const existingModal = document.querySelector('.ai-modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }

        const overlay = document.createElement('div');
        overlay.className = 'ai-modal-overlay';

        const modal = document.createElement('div');
        modal.className = 'ai-modal';
        modal.style.width = '800px';
        modal.style.maxWidth = '90vw';

        modal.innerHTML = `
            <div class="ai-modal-header">
                <h3 class="ai-modal-title">AI 分析</h3>
                <button class="ai-modal-close">×</button>
            </div>
            <div class="ai-modal-body">
                <div class="ai-analyzing">
                    <div class="ai-spinner"></div>
                    <span>正在分析...</span>
                </div>
            </div>
            <div class="ai-modal-footer">
                <button class="ai-modal-close-btn" style="padding: 8px 16px; border: 1px solid #ddd; border-radius: 4px; background: #1a73e8; color: #fff; cursor: pointer;">关闭</button>
            </div>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        const closeBtns = modal.querySelectorAll('.ai-modal-close, .ai-modal-close-btn');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => overlay.remove());
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });

        // 执行 AI 分析
        performAIAnalysis(content).then(result => {
            // 保存分析结果
            saveAnalyzedResult(answerId, content, result);
            // 刷新弹窗显示完整界面
            overlay.remove();
            const newArticleData = getAnalyzedResult(answerId);
            showUnifiedAIModal(content, answerId, newArticleData);
        }).catch(error => {
            modal.querySelector('.ai-modal-body').innerHTML = `<div style="color: #d32f2f; padding: 20px;">分析失败: ${error.message}</div>`;
        });
    }

    /**
     * 执行 AI 分析
     * @param {string} content - 文章内容
     * @param {object} options - 选项 { stream: boolean, onChunk: function }
     * @returns {Promise<string>}
     */
    async function performAIAnalysis(content, options = {}) {
        const prompt = getActivePrompt();
        return await callAIApi(content, prompt.content, options);
    }

    // ========== 后台分析管理器 ==========

    function extractAnswerTitle(listItem) {
        if (!listItem) return '';
        const titleEl = listItem.querySelector('.ContentItem-title a');
        if (titleEl) return titleEl.textContent.trim().substring(0, 60);
        const metaEl = listItem.querySelector('.ContentItem-meta .AuthorInfo-name');
        if (metaEl) return metaEl.textContent.trim();
        return '';
    }

    function saveAnalyzedResultDirect(answerId, contentText, result, promptInfo) {
        const results = GM_getValue('ai_analyzed_results', {});
        const analysisId = 'analysis_' + Date.now();
        if (!results[answerId]) {
            results[answerId] = {
                content: contentText,
                firstAnalyzedAt: Date.now(),
                analyses: []
            };
        }
        results[answerId].analyses.push({
            id: analysisId,
            promptId: promptInfo.promptId,
            promptName: promptInfo.promptName,
            promptContent: promptInfo.promptContent,
            modelLabel: promptInfo.modelLabel,
            result: result,
            timestamp: Date.now()
        });
        GM_setValue('ai_analyzed_results', results);
    }

    const bgTaskManager = {
        tasks: new Map(),
        listeners: new Set(),

        init() {
            const saved = GM_getValue('ai_bg_completed', []);
            if (Array.isArray(saved)) {
                saved.forEach(t => this.tasks.set(t.id, t));
            }
        },

        createTask(info) {
            const id = 'bg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
            const task = {
                id,
                answerId: info.answerId,
                contentText: info.contentText,
                contentPreview: (info.contentText || '').substring(0, 80),
                title: info.title || '',
                promptId: info.promptId,
                promptName: info.promptName,
                promptContent: info.promptContent,
                modelId: info.modelId,
                modelLabel: info.modelLabel,
                provider: info.provider,
                status: 'running',
                result: '',
                reasoning: '',
                error: null,
                timestamp: Date.now(),
                read: false
            };
            this.tasks.set(id, task);
            this.notify();
            return task;
        },

        async runTask(task) {
            this.notify();

            const prompts = getPrompts();
            const prompt = prompts.find(p => p.id === task.promptId) || prompts[0];
            const promptTemplate = prompt.content;
            const fullPrompt = promptTemplate.replace('{content}', task.contentText);

            const provider = task.provider || PROVIDERS.OPENAI;
            const adapter = getProviderAdapter(provider);
            const providerCfg = PROVIDER_CONFIGS[provider];
            const useStream = providerCfg?.supportsStream !== false;

            const requestConfig = adapter.buildRequest(
                { baseUrl: this._getBaseUrl(task.modelId), apiKey: this._getApiKey(task.modelId) },
                this._getModelName(task.modelId),
                fullPrompt,
                useStream
            );

            // 捕获请求调试信息（URL/Headers/Body），供 UI 状态条与「复制请求信息」展示
            const safeInfo = buildSafeRequestInfo(requestConfig);
            task.debug = {
                url: safeInfo.safeUrl,
                headers: safeInfo.safeHeaders,
                bodyPreview: safeInfo.bodyPreview,
                bodyFull: safeInfo.bodyFull
            };

            const startTime = Date.now();
            try {
                let result;
                if (useStream) {
                    result = await callAIApiStream(
                        requestConfig, adapter,
                        (content, reasoning) => {
                            task.result = content;
                            task.reasoning = reasoning;
                        },
                        (stage, info) => {
                            // 透传 HTTP 状态码与原始响应到 task，供调试面板展示
                            if (info?.httpStatus !== undefined) task.debug.httpStatus = info.httpStatus;
                            if (info?.responseText !== undefined) task.debug.responseText = info.responseText;
                        },
                        startTime,
                        (h) => { task._cancel = h.abort; }
                    );
                } else {
                    result = await new Promise((resolve, reject) => {
                        GM_xmlhttpRequest({
                            method: 'POST',
                            url: requestConfig.url,
                            headers: requestConfig.headers,
                            data: JSON.stringify(requestConfig.body),
                            timeout: 120000,
                            onload(response) {
                                task.debug.httpStatus = response.status;
                                task.debug.responseText = response.responseText;
                                try {
                                    handleAPIError(response);
                                    const data = JSON.parse(response.responseText);
                                    const parsed = adapter.parseResponse(data) || {};
                                    resolve(parsed.content || parsed.reasoning || '');
                                } catch (e) { reject(e); }
                            },
                            onerror(e) { reject(new Error('网络请求失败')); },
                            ontimeout() { reject(new Error('请求超时')); }
                        });
                    });
                }

                task.result = result || task.result || task.reasoning || '';
                task.status = 'done';

                if (task.result.trim()) {
                    saveAnalyzedResultDirect(task.answerId, task.contentText, task.result, {
                        promptId: task.promptId,
                        promptName: task.promptName,
                        promptContent: prompt.content,
                        modelLabel: task.modelLabel
                    });
                }
            } catch (e) {
                task.status = 'error';
                task.error = (task._userCancelled || e.message === '已取消') ? '已取消' : (e.message || '分析失败');
            }

            this.persist();
            this.notify();
        },

        _getModelConfig(modelId) {
            const models = getModels();
            return models.find(m => m.id === modelId) || null;
        },
        _getBaseUrl(modelId) {
            return this._getModelConfig(modelId)?.baseUrl || '';
        },
        _getApiKey(modelId) {
            return this._getModelConfig(modelId)?.apiKey || '';
        },
        _getModelName(modelId) {
            return this._getModelConfig(modelId)?.model || '';
        },

        getUnreadCount() {
            let c = 0;
            this.tasks.forEach(t => { if (t.status === 'done' && !t.read) c++; });
            return c;
        },
        getRunningCount() {
            let c = 0;
            this.tasks.forEach(t => { if (t.status === 'running') c++; });
            return c;
        },
        getTotalCount() {
            return this.tasks.size;
        },
        getAllTasks() {
            return Array.from(this.tasks.values()).sort((a, b) => b.timestamp - a.timestamp);
        },
        markAsRead(taskId) {
            const t = this.tasks.get(taskId);
            if (t) { t.read = true; this.persist(); this.notify(); }
        },
        markAllRead() {
            this.tasks.forEach(t => { if (t.status === 'done') t.read = true; });
            this.persist();
            this.notify();
        },
        removeTask(taskId) {
            this.tasks.delete(taskId);
            this.persist();
            this.notify();
        },
        cancelTask(taskId) {
            const t = this.tasks.get(taskId);
            if (t && t.status === 'running' && typeof t._cancel === 'function') {
                t._userCancelled = true;
                t._cancel();
            }
        },
        clearCompleted() {
            const toDelete = [];
            this.tasks.forEach((t, id) => { if (t.status === 'done' || t.status === 'error') toDelete.push(id); });
            toDelete.forEach(id => this.tasks.delete(id));
            this.persist();
            this.notify();
        },
        persist() {
            const toSave = [];
            this.tasks.forEach(t => {
                if (t.status === 'done' || t.status === 'error') {
                    toSave.push({
                        id: t.id, answerId: t.answerId,
                        contentPreview: t.contentPreview, title: t.title,
                        promptId: t.promptId, promptName: t.promptName,
                        promptContent: t.promptContent,
                        modelLabel: t.modelLabel,
                        status: t.status,
                        result: (t.result || '').substring(0, 800),
                        error: t.error,
                        timestamp: t.timestamp, read: t.read
                    });
                }
            });
            GM_setValue('ai_bg_completed', toSave);
        },
        onUpdate(fn) {
            this.listeners.add(fn);
            return () => this.listeners.delete(fn);
        },
        notify() {
            this.listeners.forEach(fn => { try { fn(); } catch(e) {} });
        }
    };

    // 统一的"未配置模型"反馈：提示 + 立即打开设置面板（各入口保持一致）
    function notifyNeedConfig() {
        showSuccessMessage('请先配置模型，正在打开设置面板…', true);
        createAISettingsPanel();
    }

    function startBackgroundAnalysis(answerId, contentText, promptId, listItem) {
        const config = getApiConfig();
        if (!config.activeModelId || !config.baseUrl || !config.apiKey || !config.model) {
            notifyNeedConfig();
            return null;
        }
        const prompts = getPrompts();
        const prompt = prompts.find(p => p.id === promptId) || prompts[0];
        const active = getActiveModel();
        const title = extractAnswerTitle(listItem);

        const task = bgTaskManager.createTask({
            answerId,
            contentText,
            title,
            promptId: prompt.id,
            promptName: prompt.name,
            promptContent: prompt.content,
            modelId: active.id,
            modelLabel: active.name + (active.model ? ' / ' + active.model : ''),
            provider: active.provider
        });

        bgTaskManager.runTask(task);
        showSuccessMessage(`「${prompt.name}」分析已在后台启动`);
        return task;
    }

    // ========== 悬停下拉框 ==========

    let activeDropdown = null;
    let dropdownCloseTimer = null;

    function showPromptDropdown(aiButton, listItem) {
        closePromptDropdown();

        const config = getApiConfig();
        if (!config.activeModelId || !config.baseUrl || !config.apiKey) return;

        const prompts = getPrompts();
        if (prompts.length === 0) return;

        const dropdown = document.createElement('div');
        dropdown.className = 'ai-prompt-dropdown';

        // 顶部说明：让用户预期"悬停选词=后台分析"，与点击按钮打开面板区分开
        const hint = document.createElement('div');
        hint.className = 'ai-prompt-dropdown-hint';
        hint.textContent = '选择提示词将在后台开始分析';
        hint.style.cssText = 'padding:6px 12px;font-size:11px;color:#999;border-bottom:1px solid #eee;cursor:default;';
        dropdown.appendChild(hint);

        prompts.forEach(p => {
            const item = document.createElement('button');
            item.className = 'ai-prompt-dropdown-item';
            item.textContent = p.name;
            item.title = p.content.substring(0, 80) + '...';
            item.addEventListener('click', async (e) => {
                e.stopPropagation();
                e.preventDefault();
                closePromptDropdown();

                const answerId = extractAnswerId(listItem);
                if (!answerId) { showSuccessMessage('无法获取回答 ID', true); return; }

                aiButton.disabled = true;
                aiButton.textContent = '加载中...';
                try {
                    const contentText = await getAnswerContent(listItem);
                    if (!contentText.trim()) throw new Error('无法获取回答内容');
                    startBackgroundAnalysis(answerId, contentText, p.id, listItem);
                } catch (err) {
                    showSuccessMessage(err.message, true);
                } finally {
                    aiButton.disabled = false;
                    aiButton.textContent = 'AI分析';
                }
            });
            dropdown.appendChild(item);
        });

        const divider = document.createElement('div');
        divider.className = 'ai-prompt-dropdown-divider';
        dropdown.appendChild(divider);

        const openModalItem = document.createElement('button');
        openModalItem.className = 'ai-prompt-dropdown-item open-modal';
        openModalItem.textContent = '打开分析面板...';
        openModalItem.addEventListener('click', async (e) => {
            e.stopPropagation();
            e.preventDefault();
            closePromptDropdown();
            await handleAIAnalysis(listItem, aiButton);
        });
        dropdown.appendChild(openModalItem);

        const btnRect = aiButton.getBoundingClientRect();
        dropdown.style.position = 'fixed';
        dropdown.style.left = btnRect.left + 'px';
        dropdown.style.top = (btnRect.bottom + 4) + 'px';
        document.body.appendChild(dropdown);

        const dropdownRect = dropdown.getBoundingClientRect();
        if (dropdownRect.right > window.innerWidth) {
            dropdown.style.left = (window.innerWidth - dropdownRect.width - 8) + 'px';
        }
        if (dropdownRect.bottom > window.innerHeight) {
            dropdown.style.top = (btnRect.top - dropdownRect.height - 4) + 'px';
        }

        dropdown.addEventListener('mouseenter', () => {
            clearTimeout(dropdownCloseTimer);
        });
        dropdown.addEventListener('mouseleave', () => {
            dropdownCloseTimer = setTimeout(closePromptDropdown, 200);
        });

        activeDropdown = dropdown;
    }

    function closePromptDropdown() {
        if (activeDropdown) {
            activeDropdown.remove();
            activeDropdown = null;
        }
    }

    /**
     * 渲染 AI 分析结果（Markdown）
     */
    function renderAIResult(container, markdownText) {
        if (typeof marked !== 'undefined') {
            const html = marked.parse(markdownText);
            container.innerHTML = `<div class="ai-markdown-content">${html}</div>`;
        } else {
            // 降级：简单转义显示
            container.innerHTML = `<div class="ai-markdown-content"><pre>${escapeHtml(markdownText)}</pre></div>`;
        }
    }

    /**
     * HTML 转义
     */
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * 处理 AI 分析按钮点击
     */
    async function handleAIAnalysis(listItem, aiButton) {
        const answerId = extractAnswerId(listItem);

        if (!answerId) {
            showSuccessMessage('无法获取回答 ID', true);
            return;
        }

        const config = getApiConfig();
        if (!config.activeModelId || !config.baseUrl || !config.apiKey || !config.model) {
            notifyNeedConfig();
            return;
        }

        aiButton.disabled = true;
        aiButton.textContent = '加载中...';

        try {
            const content = await getAnswerContent(listItem);
            if (!content.trim()) {
                throw new Error('无法获取回答内容');
            }

            // 获取已有分析
            const articleData = getAnalyzedResult(answerId);

            // 显示统一的分析弹窗
            showUnifiedAIModal(content, answerId, articleData);
        } catch (error) {
            showSuccessMessage(error.message, true);
        } finally {
            aiButton.disabled = false;
            aiButton.textContent = 'AI分析';
        }
    }

    /**
     * 显示统一的AI分析弹窗（支持查看历史分析和新建分析）
     */
    function showUnifiedAIModal(content, answerId, articleData) {
        const existingModal = document.querySelector('.ai-modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }

        const analyses = articleData?.analyses || [];
        const prompts = getPrompts();
        const config = getApiConfig();

        const overlay = document.createElement('div');
        overlay.className = 'ai-modal-overlay';

        const modal = document.createElement('div');
        modal.className = 'ai-modal';
        modal.style.width = '1000px';
        modal.style.maxWidth = '92vw';

        // 构建分析标签页
        let tabsHtml = '';
        let contentHtml = '';

        if (analyses.length > 0) {
            tabsHtml = analyses.map((a, idx) => `
                <button class="ai-tab-btn ${idx === 0 ? 'active' : ''}" data-index="${idx}">
                    ${escapeHtml(a.promptName)}
                </button>
            `).join('');

            contentHtml = analyses.map((a, idx) => {
                const date = new Date(a.timestamp).toLocaleString('zh-CN');
                const modelTag = a.modelLabel ? `<span class="model-tag">${escapeHtml(a.modelLabel)}</span>` : '';
                return `
                    <div class="ai-tab-content ${idx === 0 ? 'active' : ''}" data-index="${idx}">
                        <div class="ai-analysis-meta-v2">
                            <div class="ai-analysis-meta-left">
                                <span>${date}</span>
                                ${modelTag}
                            </div>
                            <div class="ai-act-btn-group">
                                <button class="ai-act-btn ai-view-prompt-btn" data-index="${idx}">查看提示词</button>
                                <button class="ai-act-btn warn ai-reanalyze-btn" data-prompt-id="${a.promptId}" data-index="${idx}">重新分析</button>
                                <button class="ai-act-btn ai-copy-result-btn" data-index="${idx}">复制</button>
                                <button class="ai-act-btn ai-export-result-btn" data-index="${idx}">导出</button>
                            </div>
                        </div>
                        <div class="ai-prompt-full" data-index="${idx}" style="display: none;">
                            <div class="ai-prompt-full-content">${escapeHtml(a.promptContent)}</div>
                        </div>
                        <div class="ai-markdown-content">${typeof marked !== 'undefined' ? marked.parse(a.result || '') : escapeHtml(a.result || '')}</div>
                    </div>
                `;
            }).join('');
        }

        // 构建提示词选择器
        const promptOptions = prompts.map(p => `
            <option value="${p.id}" ${p.id === config.activePromptId ? 'selected' : ''}>${escapeHtml(p.name)}</option>
        `).join('');

        // 构建模型快速切换下拉框
        const allModels = getModels();
        const activeModelId = getActiveModelId();
        const modelOptions = allModels.map(m => {
            const modelId = m.model || '';
            const nameContainsModel = modelId && m.name.includes(modelId);
            const label = nameContainsModel ? m.name : (modelId ? `${m.name} / ${modelId}` : m.name);
            const providerName = PROVIDER_CONFIGS[m.provider]?.name || m.provider;
            const tooltip = `${m.name}\n模型: ${modelId}\n协议: ${providerName}`;
            return `<option value="${m.id}" ${m.id === activeModelId ? 'selected' : ''} title="${escapeHtml(tooltip)}">${escapeHtml(label)}</option>`;
        }).join('');

        const hasModels = allModels.length > 0;
        const modelRowHtml = hasModels ? `
            <div class="ai-new-analysis-row" style="border-top: none; padding-bottom: 0; flex-wrap: wrap;">
                <label class="ai-model-selector-label">模型:</label>
                <select class="ai-model-selector" id="ai-new-model-select">
                    ${modelOptions}
                </select>
                <button class="ai-settings-btn" id="ai-manage-models" style="margin: 0; padding: 4px 10px; font-size: 12px;" title="打开模型管理面板">管理</button>
            </div>
        ` : `
            <div class="ai-new-analysis-row" style="border-top: none; padding-bottom: 0; background: #fff8e1; padding: 8px 12px; border-radius: 6px; border: 1px dashed #ffb74d;">
                <span style="font-size: 12px; color: #e65100;">未配置模型，无法分析</span>
                <button class="ai-settings-btn primary" id="ai-manage-models" style="margin: 0; padding: 4px 10px; font-size: 12px;">立即配置</button>
            </div>
        `;

        const articleUrl = `https://www.zhihu.com/answer/${answerId}`;

        const analysisAreaHtml = analyses.length > 0 ? `
                    <div class="ai-tabs-container">
                        <div class="ai-tabs-header">
                            <div class="ai-tabs-nav">
                                <button class="ai-tab-nav-btn ai-tab-prev" disabled>◀</button>
                                <div class="ai-tabs-scroll">
                                    ${tabsHtml}
                                </div>
                                <button class="ai-tab-nav-btn ai-tab-next" ${analyses.length <= 3 ? 'disabled' : ''}>▶</button>
                            </div>
                        </div>
                        <div class="ai-tabs-body">
                            ${contentHtml}
                        </div>
                    </div>
                ` : `
                    <div class="ai-no-analysis">
                        <p style="font-size: 15px; color: #555; margin-bottom: 6px;">该文章暂无分析记录</p>
                        <p style="font-size: 13px; color: #999;">选择下方的提示词和模型，点击「开始分析」即可</p>
                    </div>
                `;

        const hasAnalyses = analyses.length > 0;
        const showSplit = hasAnalyses && content;

        modal.innerHTML = `
            <div class="ai-modal-header">
                <h3 class="ai-modal-title">AI 分析</h3>
                <button class="ai-modal-close">×</button>
            </div>
            <div class="ai-source-bar">
                <span>来源:</span>
                <a href="${articleUrl}" target="_blank" title="在知乎中查看原文">回答 #${answerId}</a>
                ${hasAnalyses ? `<span>${analyses.length} 条分析</span>` : ''}
                ${showSplit ? `<button class="ai-toggle-original-btn" id="ai-toggle-original">原文 (${(content || '').length}字)</button>` : ''}
            </div>
            ${showSplit ? `
                <div class="ai-modal-split">
                    <div class="ai-modal-original-panel" id="ai-original-panel">
                        <div class="ai-panel-label">原文内容 <span>${(content || '').length} 字</span></div>
                        <div class="ai-original-text">${escapeHtml(content)}</div>
                    </div>
                    <div class="ai-modal-analysis-main">
                        ${analysisAreaHtml}
                    </div>
                </div>
            ` : `
                <div class="ai-modal-body" style="padding: 0;">
                    ${analysisAreaHtml}
                </div>
            `}
            <div class="ai-modal-footer" style="flex-direction: column; align-items: stretch; gap: 6px;">
                ${modelRowHtml}
                <div class="ai-new-analysis-row">
                    <label class="ai-model-selector-label">提示词:</label>
                    <select class="ai-prompt-selector" id="ai-new-prompt-select">
                        ${promptOptions}
                    </select>
                    <button class="ai-act-btn primary ai-start-analysis-btn" ${hasModels ? '' : 'disabled title="请先在上方配置模型"'}>开始分析</button>
                </div>
                <div class="ai-modal-footer-unified" style="border-top: none; padding: 4px 0 0;">
                    <button class="ai-act-btn primary ai-modal-close-btn">关闭</button>
                </div>
            </div>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        // 绑定关闭事件
        const closeBtns = modal.querySelectorAll('.ai-modal-close, .ai-modal-close-btn');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => overlay.remove());
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });

        // 绑定原文面板切换
        const toggleOriginalBtn = modal.querySelector('#ai-toggle-original');
        const originalPanel = modal.querySelector('#ai-original-panel');
        if (toggleOriginalBtn && originalPanel) {
            toggleOriginalBtn.addEventListener('click', () => {
                const isVisible = originalPanel.classList.toggle('visible');
                toggleOriginalBtn.classList.toggle('active', isVisible);
            });
        }

        // 绑定标签页切换
        modal.querySelectorAll('.ai-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = btn.dataset.index;
                modal.querySelectorAll('.ai-tab-btn').forEach(b => b.classList.remove('active'));
                modal.querySelectorAll('.ai-tab-content').forEach(c => c.classList.remove('active'));
                btn.classList.add('active');
                modal.querySelector(`.ai-tab-content[data-index="${index}"]`).classList.add('active');
            });
        });

        // 绑定左右导航
        const tabsScroll = modal.querySelector('.ai-tabs-scroll');
        const prevBtn = modal.querySelector('.ai-tab-prev');
        const nextBtn = modal.querySelector('.ai-tab-next');

        if (prevBtn && nextBtn && tabsScroll) {
            prevBtn.addEventListener('click', () => {
                tabsScroll.scrollBy({ left: -150, behavior: 'smooth' });
            });
            nextBtn.addEventListener('click', () => {
                tabsScroll.scrollBy({ left: 150, behavior: 'smooth' });
            });

            tabsScroll.addEventListener('scroll', () => {
                prevBtn.disabled = tabsScroll.scrollLeft <= 0;
                nextBtn.disabled = tabsScroll.scrollLeft >= tabsScroll.scrollWidth - tabsScroll.clientWidth - 10;
            });
        }

        // 绑定查看完整提示词
        modal.querySelectorAll('.ai-view-prompt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = btn.dataset.index;
                const promptDiv = modal.querySelector(`.ai-prompt-full[data-index="${index}"]`);
                if (promptDiv) {
                    const isVisible = promptDiv.style.display !== 'none';
                    promptDiv.style.display = isVisible ? 'none' : 'block';
                    btn.textContent = isVisible ? '查看完整提示词' : '隐藏提示词';
                }
            });
        });

        // 绑定重新分析按钮
        modal.querySelectorAll('.ai-reanalyze-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const promptId = btn.dataset.promptId;
                const index = btn.dataset.index;
                const contentDiv = modal.querySelector(`.ai-tab-content[data-index="${index}"]`);

                const confirmed = await showConfirmDialog({
                    title: '重新分析',
                    message: '将重新请求模型并覆盖当前这条分析结果，确定继续吗？',
                    confirmText: '覆盖并重新分析',
                    type: 'warn'
                });
                if (!confirmed) return;

                btn.disabled = true;
                btn.textContent = '分析中...';

                // 在该 tab 内容上方临时插入状态条和思考过程框
                let statusEl = null;
                let reasoningBox = null;
                let cancelRequest = null;   // performAIAnalysis 通过 onRequest 注入中断函数
                let userCancelled = false;  // 标记是否用户主动取消
                if (contentDiv) {
                    statusEl = createStreamStatusElement();
                    const meta = contentDiv.querySelector('.ai-analysis-meta');
                    if (meta && meta.nextSibling) {
                        contentDiv.insertBefore(statusEl, meta.nextSibling);
                    } else {
                        contentDiv.insertBefore(statusEl, contentDiv.firstChild);
                    }
                }
                const handleStatus = (stage, info) => updateStreamStatusUI(statusEl, stage, info);
                const markdownDiv = contentDiv?.querySelector('.ai-markdown-content');

                // 显示"停止"按钮，允许用户中断本次请求
                if (statusEl) {
                    const stopBtn = statusEl.querySelector('.ai-stream-stop-btn');
                    if (stopBtn) {
                        stopBtn.style.display = '';
                        stopBtn.addEventListener('click', () => {
                            if (cancelRequest) {
                                userCancelled = true;
                                cancelRequest();
                                stopBtn.disabled = true;
                                stopBtn.textContent = '已停止';
                            } else {
                                showSuccessMessage('当前请求不支持中途取消', true);
                            }
                        });
                    }
                }

                const handleChunk = (content, reasoning) => {
                    if (reasoning && !reasoningBox && statusEl) {
                        reasoningBox = createReasoningBox();
                        if (statusEl.nextSibling) {
                            statusEl.parentNode.insertBefore(reasoningBox.element, statusEl.nextSibling);
                        } else {
                            statusEl.parentNode.appendChild(reasoningBox.element);
                        }
                        reasoningBox.element.classList.add('expanded');
                    }
                    if (reasoningBox && reasoning) reasoningBox.update(reasoning);
                    if (markdownDiv && content) renderAIResult(markdownDiv, content);
                };

                // 记录原提示词，确保异常时也能在 finally 中还原，避免污染全局配置
                const originalPromptId = config.activePromptId;
                try {
                    // 临时切换到该提示词
                    setApiConfig({ activePromptId: promptId });

                    const currentConfig = getApiConfig();
                    const providerConfig = PROVIDER_CONFIGS[currentConfig.provider || PROVIDERS.OPENAI];

                    let result = '';
                    if (providerConfig?.supportsStream) {
                        result = await performAIAnalysis(content, {
                            stream: true,
                            onStatus: handleStatus,
                            onChunk: handleChunk,
                            onRequest: (h) => { cancelRequest = h.abort; }
                        });
                    } else {
                        result = await performAIAnalysis(content, {
                            onStatus: handleStatus,
                            onChunk: handleChunk,
                            onRequest: (h) => { cancelRequest = h.abort; }
                        });
                    }

                    // 兜底：若 content 空但 reasoning 非空，把推理包装后保存
                    let saved = result;
                    if (!saved || !saved.trim()) {
                        const reasoningText = reasoningBox?.element?.querySelector('[data-field="body"]')?.textContent || '';
                        if (reasoningText) {
                            saved = '> 💭 **以下为模型推理过程**（模型未输出最终答案）：\n>\n' +
                                    reasoningText.split('\n').map(l => '> ' + l).join('\n');
                        }
                    }

                    if (saved && saved.trim()) {
                        deleteAnalysisByPromptId(answerId, promptId);
                        saveAnalyzedResult(answerId, content, saved);

                        const timeSpan = contentDiv.querySelector('.ai-analysis-time');
                        if (timeSpan) {
                            timeSpan.textContent = '分析时间: ' + new Date().toLocaleString('zh-CN');
                        }

                        const newModelLabel = currentConfig.activeModelName + (currentConfig.model ? ' / ' + currentConfig.model : '');
                        let modelSpan = contentDiv.querySelector('.ai-analysis-model');
                        if (modelSpan) {
                            modelSpan.textContent = '模型: ' + newModelLabel;
                        } else {
                            modelSpan = document.createElement('span');
                            modelSpan.className = 'ai-analysis-model';
                            modelSpan.style.cssText = 'font-size: 12px; color: #1565c0;';
                            modelSpan.textContent = '模型: ' + newModelLabel;
                            const meta = contentDiv.querySelector('.ai-analysis-meta');
                            const viewBtn = meta?.querySelector('.ai-view-prompt-btn');
                            if (meta && viewBtn) meta.insertBefore(modelSpan, viewBtn);
                            else if (meta) meta.appendChild(modelSpan);
                        }

                        showSuccessMessage('重新分析完成');

                        // 短暂保留状态条 1.5s，然后清理
                        setTimeout(() => {
                            if (statusEl && statusEl.parentNode) statusEl.parentNode.removeChild(statusEl);
                            if (reasoningBox?.element?.parentNode) reasoningBox.element.parentNode.removeChild(reasoningBox.element);
                        }, 1500);
                    } else {
                        updateStreamStatusUI(statusEl, 'error', { errorMessage: '模型未返回任何内容。' });
                    }

                } catch (error) {
                    if (userCancelled || error.message === '已取消') {
                        if (statusEl) updateStreamStatusUI(statusEl, 'error', { errorMessage: '已取消' });
                        showSuccessMessage('已取消重新分析');
                    } else {
                        console.error('[知乎AI助手] 重新分析失败:', error);
                        if (statusEl) updateStreamStatusUI(statusEl, 'error', { errorMessage: error.message || '重新分析失败' });
                        showSuccessMessage('重新分析失败：' + (error.message || '未知错误'), true);
                    }
                } finally {
                    // 无论成功失败都还原提示词，避免全局 activePromptId 被静默篡改
                    setApiConfig({ activePromptId: originalPromptId });
                    btn.disabled = false;
                    btn.textContent = '重新分析';
                }
            });
        });

        // 绑定复制分析结果按钮
        modal.querySelectorAll('.ai-copy-result-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = btn.dataset.index;
                const contentDiv = modal.querySelector(`.ai-tab-content[data-index="${index}"]`);
                if (contentDiv) {
                    const markdownDiv = contentDiv.querySelector('.ai-markdown-content');
                    if (markdownDiv) {
                        const textContent = markdownDiv.innerText || markdownDiv.textContent;
                        navigator.clipboard.writeText(textContent).then(() => {
                            showSuccessMessage('已复制分析内容');
                        }).catch(() => {
                            showSuccessMessage('复制失败', true);
                        });
                    }
                }
            });
        });

        // 绑定导出分析结果按钮
        modal.querySelectorAll('.ai-export-result-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = btn.dataset.index;
                const contentDiv = modal.querySelector(`.ai-tab-content[data-index="${index}"]`);
                if (contentDiv) {
                    const markdownDiv = contentDiv.querySelector('.ai-markdown-content');
                    if (markdownDiv) {
                        exportToClipboard(markdownDiv);
                    }
                }
            });
        });

        // 绑定模型快速切换
        const modelSelect = modal.querySelector('#ai-new-model-select');
        if (modelSelect) {
            modelSelect.addEventListener('change', () => {
                setActiveModelId(modelSelect.value);
                const selectedName = modelSelect.options[modelSelect.selectedIndex]?.text || '';
                showSuccessMessage(`已切换至: ${selectedName}`);
            });
        }

        // 绑定模型管理按钮
        const manageBtn = modal.querySelector('#ai-manage-models');
        if (manageBtn) {
            manageBtn.addEventListener('click', () => {
                showModelManagerModal(() => {
                    const newModels = getModels();
                    const newActiveId = getActiveModelId();
                    modelSelect.innerHTML = newModels.map(m => {
                        const mid = m.model || '';
                        const lb = m.name.includes(mid) ? m.name : (mid ? `${m.name} / ${mid}` : m.name);
                        return `<option value="${m.id}" ${m.id === newActiveId ? 'selected' : ''}>${escapeHtml(lb)}</option>`;
                    }).join('') || '<option value="">未配置模型</option>';
                });
            });
        }

        // 绑定开始新分析按钮
        const startBtn = modal.querySelector('.ai-start-analysis-btn');
        const promptSelect = modal.querySelector('#ai-new-prompt-select');

        if (!startBtn || !promptSelect) return;

        startBtn.addEventListener('click', async () => {
            const selectedPromptId = promptSelect.value;

            const existingAnalysis = analyses.find(a => a.promptId === selectedPromptId);
            if (existingAnalysis) {
                const confirmed = await showConfirmDialog({
                    title: '覆盖已有分析',
                    message: `该文章已有「${existingAnalysis.promptName}」的分析结果，继续将覆盖旧结果。`,
                    confirmText: '覆盖并重新分析',
                    type: 'warn'
                });
                if (!confirmed) return;
                deleteAnalysisByPromptId(answerId, selectedPromptId);
            }

            const bgTask = startBackgroundAnalysis(answerId, content, selectedPromptId, null);
            if (!bgTask) return;

            startBtn.disabled = true;
            startBtn.textContent = '后台分析中...';

            let resultContainer = null;
            let statusEl = null;
            let markdownDiv = null;
            let analysisBody = modal.querySelector('.ai-tabs-body');
            if (!analysisBody) {
                const container = modal.querySelector('.ai-modal-analysis-main') || modal.querySelector('.ai-modal-body');
                if (container) {
                    const noAnalysis = container.querySelector('.ai-no-analysis');
                    if (noAnalysis) noAnalysis.style.display = 'none';
                    analysisBody = document.createElement('div');
                    analysisBody.className = 'ai-tabs-body';
                    analysisBody.style.padding = '15px';
                    container.appendChild(analysisBody);
                }
            }
            if (analysisBody) {
                resultContainer = document.createElement('div');
                resultContainer.className = 'ai-stream-result-wrapper';
                statusEl = createStreamStatusElement();
                // 透传后台任务已捕获的请求信息（URL/Headers/Body），否则调试面板这些字段会一直是「-」
                if (bgTask.debug) {
                    updateStreamStatusUI(statusEl, 'preparing', {
                        url: bgTask.debug.url,
                        headers: bgTask.debug.headers,
                        bodyPreview: bgTask.debug.bodyPreview,
                        bodyFull: bgTask.debug.bodyFull
                    });
                }
                updateStreamStatusUI(statusEl, 'sending', { elapsedMs: 0 });
                resultContainer.appendChild(statusEl);
                markdownDiv = document.createElement('div');
                markdownDiv.className = 'ai-markdown-content';
                markdownDiv.style.cssText = 'padding: 12px; border: 1px solid #e0e0e0; border-radius: 8px; min-height: 80px;';
                markdownDiv.innerHTML = '<div style="color:#999;text-align:center;padding:20px;">后台分析中，可关闭此窗口继续浏览，完成后右下角气泡会通知您</div>';
                resultContainer.appendChild(markdownDiv);
                analysisBody.appendChild(resultContainer);
                resultContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
            }

            const unsubscribe = bgTaskManager.onUpdate(() => {
                const t = bgTaskManager.tasks.get(bgTask.id);
                if (!t) return;
                if (!document.contains(modal)) {
                    unsubscribe();
                    return;
                }
                if (t.result && markdownDiv) {
                    renderAIResult(markdownDiv, t.result);
                }
                if (t.status === 'done') {
                    if (statusEl) updateStreamStatusUI(statusEl, 'done', { elapsedMs: Date.now() - t.timestamp, receivedChars: (t.result || '').length, httpStatus: t.debug?.httpStatus, responseText: t.debug?.responseText });
                    startBtn.disabled = false;
                    startBtn.textContent = '开始分析';
                    showSuccessMessage('分析完成');
                    unsubscribe();
                } else if (t.status === 'error') {
                    if (statusEl) updateStreamStatusUI(statusEl, 'error', { errorMessage: t.error || '分析失败', httpStatus: t.debug?.httpStatus, responseText: t.debug?.responseText });
                    startBtn.disabled = false;
                    startBtn.textContent = '重试';
                    unsubscribe();
                } else if (t.status === 'running' && statusEl) {
                    updateStreamStatusUI(statusEl, 'receiving', { elapsedMs: Date.now() - t.timestamp, receivedChars: (t.result || '').length });
                }
            });
        });
    }

    /**
     * 删除指定文章的指定提示词分析
     */
    function deleteAnalysisByPromptId(answerId, promptId) {
        const results = GM_getValue('ai_analyzed_results', {});
        if (results[answerId] && results[answerId].analyses) {
            results[answerId].analyses = results[answerId].analyses.filter(a => a.promptId !== promptId);
            GM_setValue('ai_analyzed_results', results);
        }
    }

    /**
     * 获取已分析的结果
     */
    function getAnalyzedResult(answerId) {
        const analyzed = GM_getValue('ai_analyzed_results', {});
        return analyzed[answerId] || null;
    }

    /**
     * 保存分析结果（支持同一文章多种分析）
     */
    function saveAnalyzedResult(answerId, content, result) {
        const results = GM_getValue('ai_analyzed_results', {});
        const activePrompt = getActivePrompt();
        const config = getApiConfig();
        const analysisId = 'analysis_' + Date.now();

        if (!results[answerId]) {
            results[answerId] = {
                content: content,
                firstAnalyzedAt: Date.now(),
                analyses: []
            };
        }

        results[answerId].analyses.push({
            id: analysisId,
            promptId: config.activePromptId,
            promptName: activePrompt.name,
            promptContent: activePrompt.content,
            modelLabel: config.activeModelName + (config.model ? ' / ' + config.model : ''),
            result: result,
            timestamp: Date.now()
        });

        GM_setValue('ai_analyzed_results', results);
    }

    /**
     * 显示历史记录弹窗（重新设计）
     */
    function showHistoryModal() {
        // 移除已存在的弹窗
        const existingModal = document.querySelector('.ai-modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }

        const results = GM_getValue('ai_analyzed_results', {});
        // 按首次分析时间倒序排列文章，检测数据格式
        const articles = [];
        const invalidArticles = [];

        Object.entries(results).forEach(([answerId, data]) => {
            // 检查数据格式是否正确
            if (data && data.analyses && Array.isArray(data.analyses) && data.content !== undefined) {
                articles.push({
                    answerId,
                    ...data,
                    firstAnalyzedAt: data.firstAnalyzedAt || Date.now()
                });
            } else {
                // 数据格式错误
                invalidArticles.push({ answerId, data });
            }
        });

        articles.sort((a, b) => b.firstAnalyzedAt - a.firstAnalyzedAt);

        const totalAnalyses = articles.reduce((sum, a) => sum + a.analyses.length, 0);

        const overlay = document.createElement('div');
        overlay.className = 'ai-modal-overlay';

        const modal = document.createElement('div');
        modal.className = 'ai-modal ai-history-modal';

        let historyContent = '';

        // 显示格式错误的数据
        if (invalidArticles.length > 0) {
            historyContent += `
                <div class="ai-invalid-data-section">
                    <div class="ai-invalid-data-title">⚠️ 发现 ${invalidArticles.length} 条旧版本数据</div>
                    <div style="font-size: 12px; color: #bf360c; margin-bottom: 10px;">这些数据由早期版本产生，可安全删除，不影响正常使用。</div>
                    ${invalidArticles.map(item => `
                        <div class="ai-invalid-item" data-answer-id="${item.answerId}">
                            <span>文章 ID: ${item.answerId}</span>
                            <button class="ai-invalid-delete" data-answer-id="${item.answerId}">删除此条</button>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        if (articles.length === 0 && invalidArticles.length === 0) {
            historyContent += '<div class="ai-history-empty"><p style="font-size: 16px; margin-bottom: 8px;">暂无分析记录</p><p style="font-size: 13px; color: #999;">在文章旁点击「AI分析」按钮即可开始</p></div>';
        } else if (articles.length > 0) {
            historyContent += articles.map((article, index) => {
                const firstDate = new Date(article.firstAnalyzedAt).toLocaleString('zh-CN');
                const articleUrl = `https://www.zhihu.com/answer/${article.answerId}`;
                const contentPreview = (article.content || '').substring(0, 100) + ((article.content || '').length > 100 ? '...' : '');
                const analysisCount = article.analyses.length;

                // 生成分析标签页（左右切换）
                const sortedAnalyses = article.analyses.sort((a, b) => b.timestamp - a.timestamp);

                const analysisTabs = sortedAnalyses.map((analysis, idx) => `
                    <button class="ai-history-tab ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
                        ${escapeHtml(analysis.promptName)}
                    </button>
                `).join('');

                const analysisContents = sortedAnalyses.map((analysis, idx) => {
                    const analysisDate = new Date(analysis.timestamp).toLocaleString('zh-CN');
                    const resultBase64 = btoa(encodeURIComponent(analysis.result || ''));
                    const modelTag = analysis.modelLabel ? `<span class="model-tag">${escapeHtml(analysis.modelLabel)}</span>` : '';
                    return `
                        <div class="ai-history-tab-content ${idx === 0 ? 'active' : ''}" data-idx="${idx}" data-result="${resultBase64}">
                            <div class="ai-analysis-meta-v2">
                                <div class="ai-analysis-meta-left">
                                    <span>${analysisDate}</span>
                                    ${modelTag}
                                </div>
                                <div class="ai-act-btn-group">
                                    <button class="ai-act-btn ai-history-view-prompt" data-idx="${idx}">查看提示词</button>
                                    <button class="ai-act-btn ai-history-copy-result" data-idx="${idx}">复制</button>
                                    <button class="ai-act-btn success ai-history-export-result" data-idx="${idx}">导出</button>
                                    <button class="ai-act-btn danger ai-history-analysis-delete" data-answer-id="${article.answerId}" data-analysis-id="${analysis.id}">删除</button>
                                </div>
                            </div>
                            <div class="ai-history-prompt-full" data-idx="${idx}" style="display: none;">
                                <div class="ai-history-prompt-text">${escapeHtml(analysis.promptContent || '无提示词内容')}</div>
                            </div>
                            <div class="ai-markdown-content">${typeof marked !== 'undefined' ? marked.parse(analysis.result || '') : escapeHtml(analysis.result || '')}</div>
                        </div>
                    `;
                }).join('');

                return `
                    <div class="ai-article-card" data-answer-id="${article.answerId}">
                        <div class="ai-article-header" data-expanded="false">
                            <div class="ai-article-info">
                                <div class="ai-article-title-row">
                                    <span class="ai-article-number">${index + 1}</span>
                                    <span class="ai-article-expand-icon">▶</span>
                                    <span class="ai-article-id">文章 #${article.answerId}</span>
                                    <span class="ai-article-count">${analysisCount} 条分析</span>
                                    <span class="ai-article-date">首次分析: ${firstDate}</span>
                                </div>
                                <div class="ai-article-preview">${escapeHtml(contentPreview)}</div>
                            </div>
                            <button class="ai-act-btn danger ai-article-delete" data-answer-id="${article.answerId}">删除全部</button>
                        </div>
                        <div class="ai-article-content" style="display: none;">
                            <div class="ai-article-original">
                                <div class="ai-section-label" style="display:flex;align-items:center;">
                                    <span>原文内容</span>
                                    <a href="${articleUrl}" target="_blank" class="ai-article-goto-link" title="在知乎中查看原文">查看原文 ↗</a>
                                </div>
                                <div class="ai-original-text">${escapeHtml(article.content || '无内容')}</div>
                            </div>
                            <div class="ai-article-analyses">
                                <div class="ai-history-tabs-nav">
                                    <button class="ai-history-nav-btn ai-history-prev" ${sortedAnalyses.length <= 1 ? 'disabled' : ''}>◀</button>
                                    <div class="ai-history-tabs-scroll">
                                        ${analysisTabs}
                                    </div>
                                    <button class="ai-history-nav-btn ai-history-next" ${sortedAnalyses.length <= 1 ? 'disabled' : ''}>▶</button>
                                </div>
                                <div class="ai-history-tabs-content">
                                    ${analysisContents}
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        modal.innerHTML = `
            <div class="ai-modal-header">
                <h3 class="ai-modal-title">AI 分析历史记录</h3>
                <div class="ai-history-stats">${articles.length} 篇文章，${totalAnalyses} 条分析</div>
                <button class="ai-modal-close">×</button>
            </div>
            <div class="ai-modal-body ai-history-list">
                ${historyContent}
            </div>
            <div class="ai-modal-footer-unified">
                <button class="ai-act-btn danger" id="ai-clear-all-history" ${articles.length === 0 ? 'disabled' : ''}>清空所有记录</button>
                <button class="ai-act-btn primary ai-modal-close-btn">关闭</button>
            </div>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        // 绑定关闭事件
        const closeBtns = modal.querySelectorAll('.ai-modal-close, .ai-modal-close-btn');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => overlay.remove());
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });

        // 绑定展开/收起事件
        modal.querySelectorAll('.ai-article-header').forEach(header => {
            header.addEventListener('click', (e) => {
                // 忽略按钮和链接点击
                if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') return;

                const card = header.closest('.ai-article-card');
                const content = card.querySelector('.ai-article-content');
                const icon = header.querySelector('.ai-article-expand-icon');
                const isExpanded = header.dataset.expanded === 'true';

                if (isExpanded) {
                    content.style.display = 'none';
                    icon.textContent = '▶';
                    header.dataset.expanded = 'false';
                } else {
                    content.style.display = 'flex';
                    icon.textContent = '▼';
                    header.dataset.expanded = 'true';
                }
            });
        });

        // 绑定历史记录中的标签页切换
        modal.querySelectorAll('.ai-article-card').forEach(card => {
            const tabsScroll = card.querySelector('.ai-history-tabs-scroll');
            const prevBtn = card.querySelector('.ai-history-prev');
            const nextBtn = card.querySelector('.ai-history-next');

            // 标签页点击切换
            card.querySelectorAll('.ai-history-tab').forEach(tab => {
                tab.addEventListener('click', () => {
                    const idx = tab.dataset.idx;
                    card.querySelectorAll('.ai-history-tab').forEach(t => t.classList.remove('active'));
                    card.querySelectorAll('.ai-history-tab-content').forEach(c => c.classList.remove('active'));
                    tab.classList.add('active');
                    card.querySelector(`.ai-history-tab-content[data-idx="${idx}"]`).classList.add('active');
                });
            });

            // 左右导航
            if (prevBtn && nextBtn && tabsScroll) {
                prevBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    tabsScroll.scrollBy({ left: -120, behavior: 'smooth' });
                });
                nextBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    tabsScroll.scrollBy({ left: 120, behavior: 'smooth' });
                });
            }

            // 查看提示词按钮
            card.querySelectorAll('.ai-history-view-prompt').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const idx = btn.dataset.idx;
                    const promptDiv = card.querySelector(`.ai-history-prompt-full[data-idx="${idx}"]`);
                    if (promptDiv) {
                        const isVisible = promptDiv.style.display !== 'none';
                        promptDiv.style.display = isVisible ? 'none' : 'block';
                        btn.textContent = isVisible ? '查看提示词' : '隐藏提示词';
                    }
                });
            });

            // 复制分析按钮
            card.querySelectorAll('.ai-history-copy-result').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const idx = btn.dataset.idx;
                    const contentDiv = card.querySelector(`.ai-history-tab-content[data-idx="${idx}"]`);
                    if (contentDiv && contentDiv.dataset.result) {
                        try {
                            const result = decodeURIComponent(atob(contentDiv.dataset.result));
                            navigator.clipboard.writeText(result).then(() => {
                                showSuccessMessage('已复制 Markdown 格式的分析内容');
                            }).catch(() => {
                                // 降级方案
                                const textarea = document.createElement('textarea');
                                textarea.value = result;
                                document.body.appendChild(textarea);
                                textarea.select();
                                document.execCommand('copy');
                                document.body.removeChild(textarea);
                                showSuccessMessage('已复制 Markdown 格式的分析内容');
                            });
                        } catch (err) {
                            showSuccessMessage('复制失败', true);
                        }
                    }
                });
            });
        });

        // 绑定导出分析结果为图片
        modal.querySelectorAll('.ai-history-export-result').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idx = btn.dataset.idx;
                // 向上找到 article-card，再找到对应的 tab-content
                const articleCard = btn.closest('.ai-article-card');
                const contentDiv = articleCard.querySelector(`.ai-history-tab-content[data-idx="${idx}"]`);
                if (contentDiv) {
                    const markdownDiv = contentDiv.querySelector('.ai-markdown-content');
                    if (markdownDiv) {
                        exportToClipboard(markdownDiv);
                    }
                }
            });
        });

        // 绑定删除单条分析事件
        modal.querySelectorAll('.ai-history-analysis-delete').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const answerId = btn.dataset.answerId;
                const analysisId = btn.dataset.analysisId;
                const confirmed = await showConfirmDialog({
                    title: '删除分析记录',
                    message: '删除后无法恢复，确定要删除这条分析记录吗？',
                    confirmText: '删除',
                    type: 'danger'
                });
                if (confirmed) {
                    deleteAnalysis(answerId, analysisId);
                    // 直接移除 DOM 元素，不重新打开弹窗
                    const card = btn.closest('.ai-article-card');
                    const tabContent = btn.closest('.ai-history-tab-content');
                    const idx = tabContent?.dataset.idx;
                    const tab = card?.querySelector(`.ai-history-tab[data-idx="${idx}"]`);
                    if (tab) tab.remove();
                    if (tabContent) tabContent.remove();
                    // 激活第一个剩余的 tab
                    const remainingTabs = card?.querySelectorAll('.ai-history-tab');
                    const remainingContents = card?.querySelectorAll('.ai-history-tab-content');
                    if (remainingTabs?.length > 0) {
                        remainingTabs[0].classList.add('active');
                        remainingContents[0]?.classList.add('active');
                        // 更新分析数量
                        const countEl = card.querySelector('.ai-article-count');
                        if (countEl) countEl.textContent = `${remainingTabs.length} 条分析`;
                    } else if (card) {
                        card.remove();
                    }
                    updateHistoryStats(modal);
                    showSuccessMessage('分析记录已删除');
                }
            });
        });

        // 绑定删除无效数据事件
        modal.querySelectorAll('.ai-invalid-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const answerId = btn.dataset.answerId;
                clearAnalyzedResult(answerId);
                const item = btn.closest('.ai-invalid-item');
                if (item) item.remove();

                // 检查是否还有无效数据
                const section = modal.querySelector('.ai-invalid-data-section');
                if (section && section.querySelectorAll('.ai-invalid-item').length === 0) {
                    section.remove();
                }

                updateHistoryStats(modal);
                showSuccessMessage('无效数据已删除');
            });
        });

        // 绑定删除整篇文章事件
        modal.querySelectorAll('.ai-article-delete').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const answerId = btn.dataset.answerId;
                const card = modal.querySelector(`.ai-article-card[data-answer-id="${answerId}"]`);
                const count = card?.querySelectorAll('.ai-history-tab').length || 0;
                const confirmed = await showConfirmDialog({
                    title: '删除全部分析',
                    message: `将删除该文章的全部 ${count} 条分析记录，此操作不可恢复。`,
                    confirmText: '全部删除',
                    type: 'danger'
                });
                if (confirmed) {
                    clearAnalyzedResult(answerId);
                    if (card) card.remove();
                    updateHistoryStats(modal);
                    showSuccessMessage('文章分析记录已删除');
                }
            });
        });

        // 绑定清空所有记录事件
        const clearAllBtn = modal.querySelector('#ai-clear-all-history');
        if (clearAllBtn) {
            clearAllBtn.addEventListener('click', async () => {
                const confirmed = await showConfirmDialog({
                    title: '清空所有记录',
                    message: `将删除全部 ${articles.length} 篇文章共 ${totalAnalyses} 条分析记录，此操作不可恢复！`,
                    confirmText: '全部清空',
                    type: 'danger'
                });
                if (confirmed) {
                    GM_setValue('ai_analyzed_results', {});
                    GM_setValue('ai_analyzed_ids', {});
                    modal.querySelector('.ai-history-list').innerHTML = '<div class="ai-history-empty"><p style="font-size: 16px; margin-bottom: 8px;">暂无分析记录</p><p style="font-size: 13px; color: #999;">在文章旁点击「AI分析」按钮即可开始</p></div>';
                    modal.querySelector('.ai-history-stats').textContent = '0 篇文章，0 条分析';
                    clearAllBtn.disabled = true;
                    showSuccessMessage('所有记录已清空');
                }
            });
        }
    }

    /**
     * 删除单条分析
     */
    function deleteAnalysis(answerId, analysisId) {
        const results = GM_getValue('ai_analyzed_results', {});
        if (results[answerId] && results[answerId].analyses) {
            results[answerId].analyses = results[answerId].analyses.filter(a => a.id !== analysisId);
            if (results[answerId].analyses.length === 0) {
                delete results[answerId];
            }
            GM_setValue('ai_analyzed_results', results);
        }
    }

    /**
     * 更新历史记录统计
     */
    function updateHistoryStats(modal) {
        // 直接从存储统计，避免依赖不存在的 DOM 选择器导致"条分析"恒为 0
        const results = GM_getValue('ai_analyzed_results', {});
        const articleCount = Object.keys(results).length;
        let totalAnalyses = 0;
        Object.values(results).forEach(data => {
            if (data && Array.isArray(data.analyses)) totalAnalyses += data.analyses.length;
        });

        const statsEl = modal.querySelector('.ai-history-stats');
        if (statsEl) {
            statsEl.textContent = `${articleCount} 篇文章，${totalAnalyses} 条分析`;
        }

        if (articleCount === 0) {
            modal.querySelector('.ai-history-list').innerHTML = '<div class="ai-history-empty">暂无分析记录</div>';
            const clearBtn = modal.querySelector('#ai-clear-all-history');
            if (clearBtn) clearBtn.disabled = true;
        }
    }

    /**
     * 根据 answerId 查找 listItem
     */
    function findListItemByAnswerId(answerId) {
        const items = document.querySelectorAll('.ContentItem');
        for (const item of items) {
            const id = extractAnswerId(item);
            if (id === answerId) return item;
        }
        return null;
    }

    /**
     * 清除分析结果
     */
    function clearAnalyzedResult(answerId) {
        const results = GM_getValue('ai_analyzed_results', {});
        delete results[answerId];
        GM_setValue('ai_analyzed_results', results);

        const analyzed = GM_getValue('ai_analyzed_ids', {});
        delete analyzed[answerId];
        GM_setValue('ai_analyzed_ids', analyzed);
    }

    /**
     * 显示 API 设置提示
     */
    function showAISettingsPrompt() {
        createAISettingsPanel();
    }

    function createAISettingsPanel(options = {}) {
        const { initialTab = 'model', onModelChanged, onPromptChanged } = options;

        if (settingsPanel) settingsPanel.remove();
        document.querySelectorAll('.ai-model-mgr-overlay, .ai-prompt-mgr-overlay').forEach(el => el.remove());

        const overlay = document.createElement('div');
        overlay.className = 'ai-modal-overlay';

        let activeTab = initialTab;

        overlay.innerHTML = `
            <div class="ai-modal" style="width: 560px; max-width: 92vw;">
                <div class="ai-modal-header" style="border-bottom: none; padding-bottom: 0;">
                    <h3 class="ai-modal-title">AI 设置</h3>
                    <button class="ai-modal-close">×</button>
                </div>
                <div class="ai-settings-tabs">
                    <div class="ai-settings-tab ${activeTab === 'model' ? 'active' : ''}" data-tab="model">模型</div>
                    <div class="ai-settings-tab ${activeTab === 'prompt' ? 'active' : ''}" data-tab="prompt">提示词</div>
                </div>
                <div class="ai-modal-body" style="padding: 0;">
                    <div class="ai-mgr-list" id="ai-settings-list"></div>
                </div>
                <div class="ai-modal-footer" id="ai-settings-footer"></div>
            </div>
        `;

        settingsPanel = overlay;
        document.body.appendChild(overlay);

        const modal = overlay.querySelector('.ai-modal');
        const listEl = modal.querySelector('#ai-settings-list');
        const footerEl = modal.querySelector('#ai-settings-footer');

        const close = () => {
            overlay.remove();
            if (typeof onModelChanged === 'function') onModelChanged();
            if (typeof onPromptChanged === 'function') onPromptChanged();
        };

        modal.querySelector('.ai-modal-close').onclick = close;
        overlay.onclick = (e) => { if (e.target === overlay) close(); };

        modal.querySelectorAll('.ai-settings-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                activeTab = tab.dataset.tab;
                modal.querySelectorAll('.ai-settings-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === activeTab));
                renderActiveTab();
            });
        });

        function renderActiveTab() {
            if (activeTab === 'model') renderModelTab();
            else renderPromptTab();
        }

        function renderModelTab() {
            const models = getModels();
            const activeId = getActiveModelId();

            if (models.length === 0) {
                listEl.innerHTML = '<div class="ai-mgr-empty">暂无模型配置，点击下方按钮添加第一个</div>';
            } else {
                listEl.innerHTML = models.map(m => {
                    const isActive = m.id === activeId;
                    const providerName = PROVIDER_CONFIGS[m.provider]?.name || m.provider;
                    const modelId = m.model || '未填写模型';
                    return `
                        <div class="ai-mgr-item ${isActive ? 'active' : ''}" data-id="${m.id}">
                            <div class="ai-mgr-radio"></div>
                            <div class="ai-mgr-info">
                                <div class="ai-mgr-name">
                                    ${escapeHtml(m.name)}
                                    ${isActive ? '<span class="badge">使用中</span>' : ''}
                                </div>
                                <div class="ai-mgr-detail">${escapeHtml(providerName)} · ${escapeHtml(modelId)} · ${escapeHtml(maskApiKey(m.apiKey))}</div>
                            </div>
                            <div class="ai-mgr-actions">
                                <button class="edit" data-id="${m.id}">编辑</button>
                                <button class="copy" data-id="${m.id}">复制</button>
                                <button class="del" data-id="${m.id}">删除</button>
                            </div>
                        </div>`;
                }).join('');
            }

            footerEl.innerHTML = `
                <span class="ai-mgr-count" style="margin-right: auto; font-size: 12px; color: #999;">${models.length > 0 ? `共 ${models.length} 个` : ''}</span>
                <button class="ai-settings-btn" id="mgr-add-model">+ 添加新模型</button>
                <button class="ai-settings-btn primary" id="mgr-done">完成</button>
            `;

            footerEl.querySelector('#mgr-add-model').onclick = () => showEditModelDialog(null, () => renderModelTab());
            footerEl.querySelector('#mgr-done').onclick = close;

            listEl.querySelectorAll('.ai-mgr-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    if (e.target.tagName === 'BUTTON') return;
                    const id = item.dataset.id;
                    if (id === getActiveModelId()) return;
                    setActiveModelId(id);
                    renderModelTab();
                    showSuccessMessage('已切换到该模型');
                });
            });

            listEl.querySelectorAll('.ai-mgr-actions .edit').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    showEditModelDialog(btn.dataset.id, () => renderModelTab());
                });
            });

            listEl.querySelectorAll('.ai-mgr-actions .copy').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (duplicateModel(btn.dataset.id)) {
                        renderModelTab();
                        showSuccessMessage('已复制模型，请编辑后使用');
                    }
                });
            });

            listEl.querySelectorAll('.ai-mgr-actions .del').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    e.stopPropagation();
                    const id = btn.dataset.id;
                    const model = getModels().find(m => m.id === id);
                    if (!model) return;
                    const isActive = getActiveModelId() === id;
                    const nextModel = getModels().filter(m => m.id !== id)[0];
                    let message = `确定要删除模型「${model.name}」吗？已有的分析记录不受影响。`;
                    if (isActive) {
                        message = nextModel
                            ? `「${model.name}」当前正在使用中，删除后将自动切换到「${nextModel.name}」。确定删除吗？`
                            : `「${model.name}」是当前唯一的模型，删除后将没有可用模型，需要重新配置才能继续分析。确定删除吗？`;
                    }
                    const confirmed = await showConfirmDialog({
                        title: '删除模型',
                        message,
                        confirmText: '删除',
                        type: 'danger'
                    });
                    if (!confirmed) return;
                    deleteModel(id);
                    renderModelTab();
                    if (isActive && nextModel) {
                        showSuccessMessage(`模型已删除，已切换至：${nextModel.name}`);
                    } else if (isActive && !nextModel) {
                        showSuccessMessage('模型已删除，当前无可用模型，请重新配置', true);
                    } else {
                        showSuccessMessage('模型已删除');
                    }
                });
            });
        }

        function renderPromptTab() {
            const prompts = getPrompts();
            const activeId = getApiConfig().activePromptId;

            if (prompts.length === 0) {
                listEl.innerHTML = '<div class="ai-mgr-empty">暂无提示词</div>';
            } else {
                listEl.innerHTML = prompts.map(p => {
                    const isActive = p.id === activeId;
                    const isModified = p.isDefault && isPromptModified(p.id);
                    const preview = p.content.length > 60 ? p.content.substring(0, 60) + '...' : p.content;
                    return `
                        <div class="ai-mgr-item ${isActive ? 'active' : ''}" data-id="${p.id}">
                            <div class="ai-mgr-radio"></div>
                            <div class="ai-mgr-info">
                                <div class="ai-mgr-name">
                                    ${escapeHtml(p.name)}
                                    ${p.isDefault ? '<span class="badge">默认</span>' : ''}
                                    ${isModified ? '<span class="badge" style="background:#fff3e0;color:#e65100;">已修改</span>' : ''}
                                    ${isActive ? '<span class="badge">使用中</span>' : ''}
                                </div>
                                <div class="ai-mgr-detail">${escapeHtml(preview)}</div>
                            </div>
                            <div class="ai-mgr-actions">
                                <button class="edit" data-id="${p.id}">编辑</button>
                                ${p.isDefault
                                    ? `<button class="restore" data-id="${p.id}" ${!isModified ? 'disabled style="opacity:0.4"' : ''}>还原</button>`
                                    : `<button class="del" data-id="${p.id}">删除</button>`}
                            </div>
                        </div>`;
                }).join('');
            }

            footerEl.innerHTML = `
                <span class="ai-mgr-count" style="margin-right: auto; font-size: 12px; color: #999;">${prompts.length > 0 ? `共 ${prompts.length} 个` : ''}</span>
                <button class="ai-settings-btn" id="mgr-add-prompt">+ 添加提示词</button>
                <button class="ai-settings-btn primary" id="mgr-prompt-done">完成</button>
            `;

            footerEl.querySelector('#mgr-add-prompt').onclick = () => {
                showAddPromptDialog();
                const observer = new MutationObserver(() => {
                    if (!document.querySelector('.ai-prompt-dialog')) {
                        observer.disconnect();
                        renderPromptTab();
                    }
                });
                observer.observe(document.body, { childList: true });
            };
            footerEl.querySelector('#mgr-prompt-done').onclick = close;

            listEl.querySelectorAll('.ai-mgr-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    if (e.target.tagName === 'BUTTON') return;
                    setApiConfig({ activePromptId: item.dataset.id });
                    renderPromptTab();
                    showSuccessMessage('已切换提示词');
                });
            });

            listEl.querySelectorAll('.ai-mgr-actions .edit').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    showEditPromptDialog(btn.dataset.id);
                    const observer = new MutationObserver(() => {
                        if (!document.querySelector('.ai-prompt-dialog')) {
                            observer.disconnect();
                            renderPromptTab();
                        }
                    });
                    observer.observe(document.body, { childList: true });
                });
            });

            listEl.querySelectorAll('.ai-mgr-actions .del').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    deletePrompt(btn.dataset.id, () => renderPromptTab());
                });
            });

            listEl.querySelectorAll('.ai-mgr-actions .restore:not([disabled])').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    restoreDefaultPrompt(btn.dataset.id, () => renderPromptTab());
                });
            });
        }

        renderActiveTab();
    }

    function showModelManagerModal(onChanged) {
        createAISettingsPanel({ initialTab: 'model', onModelChanged: onChanged });
    }

    function showPromptManagerModal(onChanged) {
        createAISettingsPanel({ initialTab: 'prompt', onPromptChanged: onChanged });
    }

    /**
     * 遮蔽 API Key 用于展示
     */
    function maskApiKey(apiKey) {
        if (!apiKey) return '未设置 API Key';
        if (apiKey.length <= 8) return apiKey.slice(0, 2) + '****';
        return apiKey.slice(0, 6) + '...' + apiKey.slice(-4);
    }

    /**
     * 新增 / 编辑模型对话框
     * @param {string|null} modelId - 为 null 时表示新增
     * @param {Function} onSaved - 保存成功后的回调
     */
    function showEditModelDialog(modelId, onSaved) {
        // 移除已存在的对话框
        const existing = document.querySelector('.ai-model-dialog');
        if (existing) existing.remove();

        const isEdit = !!modelId;
        const existingModel = isEdit ? getModels().find(m => m.id === modelId) : null;

        if (isEdit && !existingModel) {
            showSuccessMessage('模型不存在', true);
            return;
        }

        // 初始值
        const initial = existingModel || {
            name: '',
            provider: PROVIDERS.OPENAI,
            baseUrl: '',
            apiKey: '',
            model: ''
        };

        const dialog = document.createElement('div');
        dialog.className = 'ai-modal-overlay ai-model-dialog';
        dialog.innerHTML = `
            <div class="ai-modal" style="width: 560px; max-width: 90vw;">
                <div class="ai-modal-header">
                    <h3 class="ai-modal-title">${isEdit ? '编辑模型' : '添加新模型'}</h3>
                    <button class="ai-modal-close">×</button>
                </div>
                <div class="ai-modal-body">
                    <div class="ai-settings-row">
                        <label class="ai-settings-label">名称 <span style="color:#999;font-weight:normal;">(用于在列表里识别)</span></label>
                        <input type="text" class="ai-settings-input" id="model-form-name"
                               placeholder="例如: GPT-4 主力 / Claude Haiku / 公司内部 API"
                               value="${escapeHtml(initial.name)}">
                        <div class="ai-field-error" id="model-form-name-err"></div>
                    </div>

                    <div class="ai-settings-row">
                        <label class="ai-settings-label">API 协议</label>
                        <select class="ai-settings-select" id="model-form-provider">
                            ${Object.entries(PROVIDER_CONFIGS).map(([key, val]) => `
                                <option value="${key}" ${key === initial.provider ? 'selected' : ''}>${val.name}</option>
                            `).join('')}
                        </select>
                    </div>

                    <div class="ai-settings-row">
                        <label class="ai-settings-label">API Base URL <span style="color:#999;font-weight:normal;">(留空使用默认)</span></label>
                        <input type="text" class="ai-settings-input" id="model-form-baseurl"
                               placeholder="${PROVIDER_CONFIGS[initial.provider]?.defaultBaseUrl || 'https://api.openai.com/v1'}"
                               value="${escapeHtml(initial.baseUrl)}">
                    </div>

                    <div class="ai-settings-row">
                        <label class="ai-settings-label">API Key</label>
                        <input type="password" class="ai-settings-input" id="model-form-apikey"
                               placeholder="${initial.provider === PROVIDERS.ANTHROPIC ? 'sk-ant-...' : initial.provider === PROVIDERS.GEMINI ? 'AIza... (Google API Key)' : 'sk-...'}"
                               value="${escapeHtml(initial.apiKey)}">
                        <div class="ai-field-error" id="model-form-apikey-err"></div>
                    </div>

                    <div class="ai-settings-row">
                        <label class="ai-settings-label">模型 ID</label>
                        <input type="text" class="ai-settings-input" id="model-form-model"
                               placeholder="${PROVIDER_CONFIGS[initial.provider]?.defaultModel || 'gpt-3.5-turbo'}"
                               value="${escapeHtml(initial.model)}">
                        <div class="ai-field-error" id="model-form-model-err"></div>
                    </div>

                    <div class="ai-settings-row" style="background: #f5f5f5; padding: 10px; border-radius: 6px; margin-top: 12px;">
                        <label class="ai-settings-label" style="margin-bottom: 6px; color: #1a73e8;">请求 URL 预览</label>
                        <div id="model-form-url-preview" style="font-family: monospace; font-size: 12px; word-break: break-all; color: #333; line-height: 1.6;">
                            <span style="color: #999;">请填写 API Base URL、API Key 和模型名称</span>
                        </div>
                    </div>
                </div>
                <div class="ai-modal-footer">
                    ${isEdit ? '' : `<label style="margin-right: auto; font-size: 12px; color: #666; display: flex; align-items: center; gap: 4px;">
                        <input type="checkbox" id="model-form-activate" checked> 保存后立即使用
                    </label>`}
                    <button class="ai-settings-btn" id="model-form-cancel">取消</button>
                    <button class="ai-settings-btn primary" id="model-form-save">${isEdit ? '保存' : '添加'}</button>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        const closeBtn = dialog.querySelector('.ai-modal-close');
        const cancelBtn = dialog.querySelector('#model-form-cancel');
        const saveBtn = dialog.querySelector('#model-form-save');
        const close = () => dialog.remove();
        closeBtn.addEventListener('click', close);
        cancelBtn.addEventListener('click', close);
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) close();
        });

        const providerEl = dialog.querySelector('#model-form-provider');
        const baseUrlEl = dialog.querySelector('#model-form-baseurl');
        const apiKeyEl = dialog.querySelector('#model-form-apikey');
        const modelEl = dialog.querySelector('#model-form-model');
        const previewEl = dialog.querySelector('#model-form-url-preview');

        function updatePreview() {
            const provider = providerEl.value;
            const baseUrl = baseUrlEl.value.trim();
            const apiKey = apiKeyEl.value.trim();
            const model = modelEl.value.trim();

            if (!baseUrl || !model) {
                previewEl.innerHTML = '<span style="color: #999;">请填写 API Base URL 和模型名称</span>';
                return;
            }

            const providerConfig = PROVIDER_CONFIGS[provider];
            let fullUrl = '';
            let authInfo = '';

            if (provider === PROVIDERS.GEMINI) {
                // 鉴权走 x-goog-api-key 请求头，URL 不再带 ?key=
                fullUrl = `${normalizeBaseUrl(provider, baseUrl)}/models/${model || 'MODEL_NAME'}:generateContent`;
            } else {
                fullUrl = `${normalizeBaseUrl(provider, baseUrl)}${providerConfig.endpoint}`;
            }

            if (provider === PROVIDERS.ANTHROPIC) {
                authInfo = apiKey ? `${apiKey.slice(0, 10)}...` : 'API Key (x-api-key header)';
            } else if (provider === PROVIDERS.GEMINI) {
                authInfo = 'API Key (x-goog-api-key header)';
            } else {
                authInfo = apiKey ? `Bearer ${apiKey.slice(0, 8)}...` : 'Bearer YOUR_API_KEY';
            }

            previewEl.innerHTML = `
                <div style="margin-bottom: 6px;">
                    <span style="color: #1a73e8; font-weight: 500;">完整请求 URL:</span><br>
                    <span style="color: #333;">${escapeHtml(fullUrl)}</span>
                </div>
                <div>
                    <span style="color: #1a73e8; font-weight: 500;">认证方式:</span> ${authInfo}
                </div>
            `;
        }

        providerEl.addEventListener('change', () => {
            const provider = providerEl.value;
            const providerConfig = PROVIDER_CONFIGS[provider];

            baseUrlEl.placeholder = providerConfig.defaultBaseUrl || 'https://api.openai.com/v1';
            modelEl.placeholder = providerConfig.defaultModel || 'gpt-3.5-turbo';

            if (provider === PROVIDERS.ANTHROPIC) {
                apiKeyEl.placeholder = 'sk-ant-...';
            } else if (provider === PROVIDERS.GEMINI) {
                apiKeyEl.placeholder = 'AIza... (Google API Key)';
            } else {
                apiKeyEl.placeholder = 'sk-...';
            }
            updatePreview();
        });

        baseUrlEl.addEventListener('input', updatePreview);
        apiKeyEl.addEventListener('input', updatePreview);
        modelEl.addEventListener('input', updatePreview);
        updatePreview();

        saveBtn.addEventListener('click', () => {
            const name = dialog.querySelector('#model-form-name').value.trim();
            const provider = providerEl.value;
            let baseUrl = baseUrlEl.value.trim();
            const apiKey = apiKeyEl.value.trim();
            const model = modelEl.value.trim();

            // inline 校验
            const showFieldErr = (id, msg) => {
                const el = dialog.querySelector(`#${id}`);
                const errEl = dialog.querySelector(`#${id}-err`);
                if (el) el.classList.toggle('invalid', !!msg);
                if (errEl) { errEl.textContent = msg || ''; errEl.classList.toggle('show', !!msg); }
            };
            showFieldErr('model-form-name', '');
            showFieldErr('model-form-apikey', '');
            showFieldErr('model-form-model', '');
            let hasError = false;
            if (!name) { showFieldErr('model-form-name', '请填写名称，用于区分不同的模型配置'); hasError = true; }
            if (!apiKey) { showFieldErr('model-form-apikey', '请填写 API Key'); hasError = true; }
            if (!model) { showFieldErr('model-form-model', '请填写模型 ID，如 gpt-4o、claude-3-haiku-20240307'); hasError = true; }
            if (hasError) return;
            if (!baseUrl) {
                baseUrl = PROVIDER_CONFIGS[provider]?.defaultBaseUrl || '';
                if (!baseUrl) {
                    showSuccessMessage('请填写 API Base URL', true);
                    return;
                }
            }

            const data = { name, provider, baseUrl, apiKey, model };
            let savedModel;
            if (isEdit) {
                savedModel = updateModel(modelId, data);
                showSuccessMessage('模型已更新');
            } else {
                savedModel = addModel(data);
                const activateChk = dialog.querySelector('#model-form-activate');
                if (activateChk && activateChk.checked) {
                    setActiveModelId(savedModel.id);
                }
                showSuccessMessage('模型已添加');
            }

            close();
            if (typeof onSaved === 'function') {
                onSaved(savedModel);
            }
        });
    }

    /**
     * 更新提示词列表显示
     */
    function updatePromptList(container) {
        const prompts = getPrompts();
        const config = getApiConfig();

        container.innerHTML = prompts.map(p => {
            const isModified = p.isDefault && isPromptModified(p.id);
            return `
            <div class="ai-prompt-item ${p.id === config.activePromptId ? 'active' : ''}" data-id="${p.id}">
                <div class="ai-prompt-name">${escapeHtml(p.name)} ${p.isDefault ? '(默认)' : ''} ${isModified ? '<span style="color: #ff9800; font-size: 11px;">(已修改)</span>' : ''}</div>
                <div class="ai-prompt-preview" title="${escapeHtml(p.content)}">${escapeHtml(p.content.substring(0, 80))}${p.content.length > 80 ? '...' : ''}</div>
                <div class="ai-prompt-actions">
                    <button class="edit-prompt" data-id="${p.id}">编辑</button>
                    ${p.isDefault ? `<button class="restore-prompt" data-id="${p.id}" ${!isModified ? 'disabled style="opacity:0.5"' : ''}>还原默认</button>` : `<button class="delete-prompt" data-id="${p.id}">删除</button>`}
                </div>
            </div>
        `}).join('');

        // 绑定事件
        container.querySelectorAll('.ai-prompt-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (e.target.tagName === 'BUTTON') return;
                const id = item.dataset.id;
                setApiConfig({ activePromptId: id });
                // 同步更新下拉框
                const select = document.getElementById('ai-prompt-select');
                if (select) {
                    select.value = id;
                }
                updatePromptList(container);
                showSuccessMessage(`已切换为: ${item.querySelector('.ai-prompt-name').textContent.split('(')[0].trim()}`);
            });
        });

        container.querySelectorAll('.edit-prompt').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                showEditPromptDialog(btn.dataset.id);
            });
        });

        container.querySelectorAll('.delete-prompt').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                deletePrompt(btn.dataset.id, () => updatePromptList(container));
            });
        });

        container.querySelectorAll('.restore-prompt:not([disabled])').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                restoreDefaultPrompt(btn.dataset.id, () => updatePromptList(container));
            });
        });
    }

    /**
     * 检查默认提示词是否被修改
     */
    function isPromptModified(promptId) {
        const prompts = getPrompts();
        const currentPrompt = prompts.find(p => p.id === promptId);
        const originalPrompt = ORIGINAL_DEFAULT_PROMPTS.find(p => p.id === promptId);

        if (!currentPrompt || !originalPrompt) return false;

        return currentPrompt.name !== originalPrompt.name || currentPrompt.content !== originalPrompt.content;
    }

    /**
     * 还原默认提示词
     */
    async function restoreDefaultPrompt(promptId, callback) {
        const originalPrompt = ORIGINAL_DEFAULT_PROMPTS.find(p => p.id === promptId);
        if (!originalPrompt) return;

        const confirmed = await showConfirmDialog({
            title: '还原默认提示词',
            message: `将「${originalPrompt.name}」还原为默认内容，您的修改将丢失。`,
            confirmText: '还原',
            type: 'warn'
        });
        if (!confirmed) return;

        const prompts = getPrompts();
        const idx = prompts.findIndex(p => p.id === promptId);
        if (idx !== -1) {
            prompts[idx].name = originalPrompt.name;
            prompts[idx].content = originalPrompt.content;
            savePrompts(prompts);
        }

        // 更新提示词选择框
        const select = document.getElementById('ai-prompt-select');
        if (select) {
            const option = select.querySelector(`option[value="${promptId}"]`);
            if (option) option.textContent = originalPrompt.name;
        }

        callback();
        showSuccessMessage('提示词已还原为默认设置');
    }

    /**
     * 在指定输入框下方显示/清除 inline 校验错误（复用 .ai-field-error 样式，容器按需创建）
     */
    function setInlineError(inputId, msg) {
        const input = document.getElementById(inputId);
        if (!input) return;
        let err = document.getElementById(inputId + '-err');
        if (!err) {
            err = document.createElement('div');
            err.className = 'ai-field-error';
            err.id = inputId + '-err';
            input.parentNode.appendChild(err);
        }
        err.textContent = msg || '';
        err.classList.toggle('show', !!msg);
    }

    /**
     * 显示添加提示词对话框
     */
    function showAddPromptDialog() {
        const existingDialog = document.querySelector('.ai-prompt-dialog');
        if (existingDialog) existingDialog.remove();

        const dialog = document.createElement('div');
        dialog.className = 'ai-modal-overlay ai-prompt-dialog';
        dialog.innerHTML = `
            <div class="ai-modal" style="width: 500px;">
                <div class="ai-modal-header">
                    <h3 class="ai-modal-title">添加自定义提示词</h3>
                    <button class="ai-modal-close">×</button>
                </div>
                <div class="ai-modal-body">
                    <div class="ai-settings-row">
                        <label class="ai-settings-label">名称</label>
                        <input type="text" class="ai-settings-input" id="new-prompt-name" placeholder="例如: 总结摘要">
                    </div>
                    <div class="ai-settings-row">
                        <label class="ai-settings-label">提示词内容 (使用 {content} 表示要分析的内容)</label>
                        <textarea class="ai-settings-input" id="new-prompt-content" rows="6" style="resize: vertical; font-size: 13px;" placeholder="请总结以下内容的要点：\n\n{content}"></textarea>
                    </div>
                </div>
                <div class="ai-modal-footer">
                    <button class="ai-settings-btn" id="cancel-add-prompt">取消</button>
                    <button class="ai-settings-btn primary" id="confirm-add-prompt">保存</button>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        const closeBtn = dialog.querySelector('.ai-modal-close');
        const cancelBtn = dialog.querySelector('#cancel-add-prompt');
        const confirmBtn = dialog.querySelector('#confirm-add-prompt');

        const close = () => dialog.remove();
        closeBtn.addEventListener('click', close);
        cancelBtn.addEventListener('click', close);
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) close();
        });

        confirmBtn.addEventListener('click', () => {
            const name = document.getElementById('new-prompt-name').value.trim();
            const content = document.getElementById('new-prompt-content').value.trim();

            setInlineError('new-prompt-name', '');
            setInlineError('new-prompt-content', '');
            let hasError = false;
            if (!name) { setInlineError('new-prompt-name', '请填写名称，用于区分不同的提示词'); hasError = true; }
            if (!content) { setInlineError('new-prompt-content', '请填写提示词内容'); hasError = true; }
            else if (!content.includes('{content}')) { setInlineError('new-prompt-content', '提示词必须包含 {content} 占位符，用于插入文章内容'); hasError = true; }
            if (hasError) return;

            const prompts = getPrompts();
            prompts.push({
                id: 'custom_' + Date.now(),
                name: name,
                content: content,
                editable: true
            });
            savePrompts(prompts);

            // 刷新提示词选择框
            const select = document.getElementById('ai-prompt-select');
            if (select) {
                const option = document.createElement('option');
                option.value = prompts[prompts.length - 1].id;
                option.textContent = name;
                option.selected = true;
                select.appendChild(option);
            }

            // 更新提示词列表
            const list = document.getElementById('ai-prompt-list');
            if (list) {
                updatePromptList(list);
            }

            close();
            showSuccessMessage('提示词已添加');
        });
    }

    /**
     * 获取提示词的使用统计
     */
    function getPromptUsageStats(promptId) {
        const results = GM_getValue('ai_analyzed_results', {});
        let articleCount = 0;
        let analysisCount = 0;
        const articles = [];

        Object.entries(results).forEach(([answerId, data]) => {
            if (data.analyses && Array.isArray(data.analyses)) {
                const matchingAnalyses = data.analyses.filter(a => a.promptId === promptId);
                if (matchingAnalyses.length > 0) {
                    articleCount++;
                    analysisCount += matchingAnalyses.length;
                    articles.push({
                        answerId,
                        count: matchingAnalyses.length
                    });
                }
            }
        });

        return { articleCount, analysisCount, articles };
    }

    /**
     * 获取提示词的所有历史版本（从分析记录中提取）
     */
    function getPromptVersions(promptId) {
        const results = GM_getValue('ai_analyzed_results', {});
        const versions = new Map(); // content -> { content, name, count, firstUsed }

        Object.entries(results).forEach(([answerId, data]) => {
            if (data.analyses && Array.isArray(data.analyses)) {
                data.analyses.forEach(analysis => {
                    if (analysis.promptId === promptId && analysis.promptContent) {
                        const key = analysis.promptContent;
                        if (versions.has(key)) {
                            const v = versions.get(key);
                            v.count++;
                            v.firstUsed = Math.min(v.firstUsed, analysis.timestamp);
                        } else {
                            versions.set(key, {
                                content: analysis.promptContent,
                                name: analysis.promptName,
                                count: 1,
                                firstUsed: analysis.timestamp
                            });
                        }
                    }
                });
            }
        });

        // 转换为数组并按使用时间排序
        return Array.from(versions.values()).sort((a, b) => b.firstUsed - a.firstUsed);
    }

    /**
     * 显示编辑提示词对话框
     */
    function showEditPromptDialog(promptId) {
        const prompts = getPrompts();
        const prompt = prompts.find(p => p.id === promptId);
        if (!prompt) return;

        const existingDialog = document.querySelector('.ai-prompt-dialog');
        if (existingDialog) existingDialog.remove();

        const isDefault = prompt.isDefault;
        const isModified = isDefault && isPromptModified(promptId);
        const usageStats = getPromptUsageStats(promptId);
        const versions = getPromptVersions(promptId);

        // 检查当前内容是否与某个历史版本相同
        const currentVersionInHistory = versions.find(v => v.content === prompt.content);

        const dialog = document.createElement('div');
        dialog.className = 'ai-modal-overlay ai-prompt-dialog';

        // 构建历史版本列表
        let versionsHtml = '';
        if (versions.length > 0) {
            versionsHtml = `
                <div class="ai-prompt-versions">
                    <div class="ai-prompt-versions-title">历史版本 (${versions.length}) <button class="ai-prompt-versions-manage" style="margin-left: 10px; font-size: 11px; padding: 2px 8px; border: 1px solid #1a73e8; border-radius: 4px; background: #fff; color: #1a73e8; cursor: pointer;">管理版本</button></div>
                    <div class="ai-prompt-versions-list">
                        ${versions.map((v, idx) => {
                            const date = new Date(v.firstUsed).toLocaleDateString('zh-CN');
                            const isCurrent = v.content === prompt.content;
                            return `
                                <div class="ai-prompt-version-item ${isCurrent ? 'current' : ''}" data-idx="${idx}">
                                    <div class="ai-prompt-version-info">
                                        <span class="ai-prompt-version-name">${escapeHtml(v.name)}</span>
                                        <span class="ai-prompt-version-stats">${v.count} 条分析</span>
                                        <span class="ai-prompt-version-date">${date}</span>
                                        ${isCurrent ? '<span class="ai-prompt-version-current">当前</span>' : ''}
                                    </div>
                                    <div class="ai-prompt-version-actions">
                                        <button class="ai-prompt-version-view" data-idx="${idx}">查看关联</button>
                                        <button class="ai-prompt-version-use" data-idx="${idx}" ${isCurrent ? 'disabled' : ''}>使用</button>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }

        dialog.innerHTML = `
            <div class="ai-modal" style="width: 600px; max-width: 90vw;">
                <div class="ai-modal-header">
                    <h3 class="ai-modal-title">编辑提示词 ${isDefault ? '(默认)' : ''}</h3>
                    <button class="ai-modal-close">×</button>
                </div>
                <div class="ai-modal-body">
                    ${usageStats.analysisCount > 0 ? `
                        <div class="ai-prompt-usage-info">
                            <span>📊 已用于 <strong>${usageStats.articleCount}</strong> 篇文章，共 <strong>${usageStats.analysisCount}</strong> 条分析</span>
                            ${!currentVersionInHistory ? '<span class="ai-prompt-usage-warning">⚠️ 修改后将创建新版本</span>' : ''}
                        </div>
                    ` : ''}

                    <div class="ai-settings-row">
                        <label class="ai-settings-label">名称</label>
                        <input type="text" class="ai-settings-input" id="edit-prompt-name" value="${escapeHtml(prompt.name)}">
                    </div>
                    <div class="ai-settings-row">
                        <label class="ai-settings-label">提示词内容 (使用 {content} 表示要分析的内容)</label>
                        <textarea class="ai-settings-input" id="edit-prompt-content" rows="6" style="resize: vertical; font-size: 13px;">${escapeHtml(prompt.content)}</textarea>
                    </div>

                    ${versionsHtml}
                </div>
                <div class="ai-modal-footer">
                    ${isDefault ? `<button class="ai-settings-btn" id="restore-in-dialog" style="margin-right: auto; color: #ff9800; border-color: #ff9800;" ${!isModified ? 'disabled style="margin-right: auto; opacity: 0.5;"' : ''}>还原默认</button>` : ''}
                    <button class="ai-settings-btn" id="cancel-edit-prompt">取消</button>
                    <button class="ai-settings-btn primary" id="confirm-edit-prompt">保存</button>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        const closeBtn = dialog.querySelector('.ai-modal-close');
        const cancelBtn = dialog.querySelector('#cancel-edit-prompt');
        const confirmBtn = dialog.querySelector('#confirm-edit-prompt');
        const restoreBtn = dialog.querySelector('#restore-in-dialog');

        const close = () => dialog.remove();
        closeBtn.addEventListener('click', close);
        cancelBtn.addEventListener('click', close);
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) close();
        });

        // 绑定历史版本使用按钮
        dialog.querySelectorAll('.ai-prompt-version-use').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.idx);
                const version = versions[idx];
                if (version) {
                    document.getElementById('edit-prompt-name').value = version.name;
                    document.getElementById('edit-prompt-content').value = version.content;
                    showSuccessMessage('已加载历史版本，点击保存以应用');
                }
            });
        });

        // 查看版本关联的文章
        dialog.querySelectorAll('.ai-prompt-version-view').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.idx);
                const version = versions[idx];
                if (version) {
                    showVersionArticlesModal(promptId, version);
                }
            });
        });

        // 管理版本按钮
        const manageBtn = dialog.querySelector('.ai-prompt-versions-manage');
        if (manageBtn) {
            manageBtn.addEventListener('click', () => {
                showPromptVersionsManager(promptId, prompt.name, versions);
            });
        }

        // 还原默认按钮：与列表页一致——确认后直接还原并保存，避免"以为已还原其实没保存"
        if (restoreBtn && !restoreBtn.disabled) {
            restoreBtn.addEventListener('click', async () => {
                const originalPrompt = ORIGINAL_DEFAULT_PROMPTS.find(p => p.id === promptId);
                if (!originalPrompt) return;
                const confirmed = await showConfirmDialog({
                    title: '还原默认提示词',
                    message: `将「${originalPrompt.name}」还原为默认内容，您当前的修改将丢失。`,
                    confirmText: '还原并保存',
                    type: 'warn'
                });
                if (!confirmed) return;
                document.getElementById('edit-prompt-name').value = originalPrompt.name;
                document.getElementById('edit-prompt-content').value = originalPrompt.content;
                confirmBtn.click();
            });
        }

        confirmBtn.addEventListener('click', () => {
            const name = document.getElementById('edit-prompt-name').value.trim();
            const content = document.getElementById('edit-prompt-content').value.trim();

            setInlineError('edit-prompt-name', '');
            setInlineError('edit-prompt-content', '');
            let hasError = false;
            if (!name) { setInlineError('edit-prompt-name', '请填写名称，用于区分不同的提示词'); hasError = true; }
            if (!content) { setInlineError('edit-prompt-content', '请填写提示词内容'); hasError = true; }
            else if (!content.includes('{content}')) { setInlineError('edit-prompt-content', '提示词必须包含 {content} 占位符，用于插入文章内容'); hasError = true; }
            if (hasError) return;

            const idx = prompts.findIndex(p => p.id === promptId);
            if (idx !== -1) {
                prompts[idx].name = name;
                prompts[idx].content = content;
                savePrompts(prompts);
            }

            // 更新提示词选择框
            const select = document.getElementById('ai-prompt-select');
            if (select) {
                const option = select.querySelector(`option[value="${promptId}"]`);
                if (option) option.textContent = name;
            }

            // 更新提示词列表
            const list = document.getElementById('ai-prompt-list');
            if (list) {
                updatePromptList(list);
            }

            close();
            showSuccessMessage('提示词已更新');
        });
    }

    /**
     * 删除提示词
     */
    async function deletePrompt(promptId, callback) {
        const prompts = getPrompts();
        const prompt = prompts.find(p => p.id === promptId);

        // 默认提示词不能删除
        if (prompt && prompt.isDefault) {
            showSuccessMessage('默认提示词不能删除，只能编辑或还原', true);
            return;
        }

        const confirmed = await showConfirmDialog({
            title: '删除提示词',
            message: `确定要删除提示词「${prompt?.name || ''}」吗？已使用该提示词的分析记录不受影响。`,
            confirmText: '删除',
            type: 'danger'
        });
        if (!confirmed) return;

        const filtered = prompts.filter(p => p.id !== promptId);
        savePrompts(filtered);

        // 如果删除的是当前选中的，恢复默认
        const config = getApiConfig();
        if (config.activePromptId === promptId) {
            setApiConfig({ activePromptId: DEFAULT_PROMPTS[0].id });
        }

        // 更新提示词选择框
        const select = document.getElementById('ai-prompt-select');
        if (select) {
            const option = select.querySelector(`option[value="${promptId}"]`);
            if (option) option.remove();
        }

        callback();
        showSuccessMessage('提示词已删除');
    }

    /**
     * 显示版本关联的文章弹窗
     */
    function showVersionArticlesModal(promptId, version) {
        const results = GM_getValue('ai_analyzed_results', {});
        const articles = [];

        Object.entries(results).forEach(([answerId, data]) => {
            if (data.analyses && Array.isArray(data.analyses)) {
                const matchingAnalyses = data.analyses.filter(a =>
                    a.promptId === promptId && a.promptContent === version.content
                );
                if (matchingAnalyses.length > 0) {
                    articles.push({
                        answerId,
                        content: data.content,
                        analyses: matchingAnalyses
                    });
                }
            }
        });

        const overlay = document.createElement('div');
        overlay.className = 'ai-modal-overlay';

        const modal = document.createElement('div');
        modal.className = 'ai-modal';
        modal.style.width = '700px';
        modal.style.maxWidth = '90vw';

        modal.innerHTML = `
            <div class="ai-modal-header">
                <h3 class="ai-modal-title">版本关联文章 - ${escapeHtml(version.name)}</h3>
                <button class="ai-modal-close">×</button>
            </div>
            <div class="ai-modal-body" style="max-height: 60vh; overflow-y: auto;">
                <div class="ai-version-prompt-preview">
                    <strong>提示词内容:</strong>
                    <div style="background: #f5f5f5; padding: 10px; border-radius: 4px; margin-top: 8px; font-size: 12px; white-space: pre-wrap; max-height: 100px; overflow-y: auto;">${escapeHtml(version.content)}</div>
                </div>
                <div style="margin-top: 15px;">
                    <div style="font-size: 13px; font-weight: 600; margin-bottom: 10px;">关联文章 (${articles.length} 篇，${version.count} 条分析)</div>
                    ${articles.length === 0 ? '<div style="color: #999; text-align: center; padding: 20px;">无关联文章</div>' : articles.map(article => {
                        const preview = (article.content || '').substring(0, 80) + ((article.content || '').length > 80 ? '...' : '');
                        return `
                            <div class="ai-version-article-item" data-answer-id="${article.answerId}">
                                <div class="ai-version-article-info">
                                    <a href="https://www.zhihu.com/answer/${article.answerId}" target="_blank" class="ai-version-article-link">文章 #${article.answerId}</a>
                                    <span class="ai-version-article-count">${article.analyses.length} 条分析</span>
                                </div>
                                <div class="ai-version-article-preview">${escapeHtml(preview)}</div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            <div class="ai-modal-footer">
                <button class="ai-modal-close-btn" style="padding: 8px 16px; border: 1px solid #ddd; border-radius: 4px; background: #1a73e8; color: #fff; cursor: pointer;">关闭</button>
            </div>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        const closeBtns = modal.querySelectorAll('.ai-modal-close, .ai-modal-close-btn');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => overlay.remove());
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });
    }

    /**
     * 显示提示词版本管理器
     */
    function showPromptVersionsManager(promptId, promptName, versions) {
        const overlay = document.createElement('div');
        overlay.className = 'ai-modal-overlay';

        const modal = document.createElement('div');
        modal.className = 'ai-modal';
        modal.style.width = '800px';
        modal.style.maxWidth = '90vw';

        const versionsHtml = versions.map((v, idx) => {
            const date = new Date(v.firstUsed).toLocaleDateString('zh-CN');
            return `
                <div class="ai-version-manager-item" data-idx="${idx}">
                    <div class="ai-version-manager-header">
                        <div class="ai-version-manager-info">
                            <span class="ai-version-manager-name">${escapeHtml(v.name)}</span>
                            <span class="ai-version-manager-stats">${v.count} 条分析</span>
                            <span class="ai-version-manager-date">${date}</span>
                        </div>
                        <div class="ai-version-manager-actions">
                            <button class="ai-version-filter-btn" data-idx="${idx}">筛选历史记录</button>
                        </div>
                    </div>
                    <div class="ai-version-manager-content">
                        <div style="font-size: 11px; color: #999; margin-bottom: 5px;">提示词内容:</div>
                        <div style="background: #f5f5f5; padding: 8px; border-radius: 4px; font-size: 12px; white-space: pre-wrap; max-height: 80px; overflow-y: auto;">${escapeHtml(v.content)}</div>
                    </div>
                </div>
            `;
        }).join('');

        modal.innerHTML = `
            <div class="ai-modal-header">
                <h3 class="ai-modal-title">提示词版本管理 - ${escapeHtml(promptName)}</h3>
                <button class="ai-modal-close">×</button>
            </div>
            <div class="ai-modal-body" style="max-height: 60vh; overflow-y: auto;">
                ${versions.length === 0 ? '<div style="color: #999; text-align: center; padding: 40px;">暂无历史版本</div>' : versionsHtml}
            </div>
            <div class="ai-modal-footer">
                <button class="ai-modal-close-btn" style="padding: 8px 16px; border: 1px solid #ddd; border-radius: 4px; background: #1a73e8; color: #fff; cursor: pointer;">关闭</button>
            </div>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        const closeBtns = modal.querySelectorAll('.ai-modal-close, .ai-modal-close-btn');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => overlay.remove());
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });

        // 筛选历史记录按钮
        modal.querySelectorAll('.ai-version-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.idx);
                const version = versions[idx];
                if (version) {
                    overlay.remove();
                    showFilteredHistoryModal(promptId, version);
                }
            });
        });
    }

    /**
     * 显示按版本筛选的历史记录
     */
    function showFilteredHistoryModal(promptId, version) {
        const results = GM_getValue('ai_analyzed_results', {});
        const articles = [];

        Object.entries(results).forEach(([answerId, data]) => {
            if (data.analyses && Array.isArray(data.analyses)) {
                const matchingAnalyses = data.analyses.filter(a =>
                    a.promptId === promptId && a.promptContent === version.content
                );
                if (matchingAnalyses.length > 0) {
                    articles.push({
                        answerId,
                        content: data.content,
                        analyses: matchingAnalyses,
                        firstAnalyzedAt: data.firstAnalyzedAt
                    });
                }
            }
        });

        articles.sort((a, b) => b.firstAnalyzedAt - a.firstAnalyzedAt);

        const overlay = document.createElement('div');
        overlay.className = 'ai-modal-overlay';

        const modal = document.createElement('div');
        modal.className = 'ai-modal ai-history-modal';

        let historyContent = '';
        if (articles.length === 0) {
            historyContent = '<div class="ai-history-empty">该版本暂无关联分析</div>';
        } else {
            historyContent = articles.map(article => {
                const articleUrl = `https://www.zhihu.com/answer/${article.answerId}`;
                const contentPreview = (article.content || '').substring(0, 100) + ((article.content || '').length > 100 ? '...' : '');

                const analysisItems = article.analyses.map(analysis => {
                    const analysisDate = new Date(analysis.timestamp).toLocaleString('zh-CN');
                    const resultBase64 = btoa(encodeURIComponent(analysis.result || ''));
                    return `
                        <div class="ai-filtered-analysis-item" data-result="${resultBase64}">
                            <div class="ai-filtered-analysis-meta">
                                <span>${analysisDate}</span>
                                ${analysis.modelLabel ? `<span style="font-size: 12px; color: #1565c0;">模型: ${escapeHtml(analysis.modelLabel)}</span>` : ''}
                                <button class="ai-filtered-copy-btn">复制</button>
                                <button class="ai-filtered-export-btn">导出</button>
                                <button class="ai-filtered-delete-btn" data-answer-id="${article.answerId}" data-analysis-id="${analysis.id}">删除</button>
                            </div>
                            <div class="ai-markdown-content" style="font-size: 13px;">${typeof marked !== 'undefined' ? marked.parse(analysis.result || '') : escapeHtml(analysis.result || '')}</div>
                        </div>
                    `;
                }).join('');

                return `
                    <div class="ai-filtered-article" data-answer-id="${article.answerId}">
                        <div class="ai-filtered-article-header">
                            <a href="${articleUrl}" target="_blank" class="ai-article-link">文章 #${article.answerId}</a>
                            <span class="ai-article-count">${article.analyses.length} 条分析</span>
                        </div>
                        <div class="ai-filtered-article-preview">${escapeHtml(contentPreview)}</div>
                        <div class="ai-filtered-analyses">
                            ${analysisItems}
                        </div>
                    </div>
                `;
            }).join('');
        }

        modal.innerHTML = `
            <div class="ai-modal-header">
                <h3 class="ai-modal-title">筛选结果 - ${escapeHtml(version.name)}</h3>
                <div class="ai-history-stats">${articles.length} 篇文章，${version.count} 条分析</div>
                <button class="ai-modal-close">×</button>
            </div>
            <div class="ai-modal-body ai-history-list">
                <div class="ai-filter-info" style="background: #e3f2fd; padding: 10px 15px; border-radius: 6px; margin-bottom: 15px; font-size: 12px;">
                    <strong>筛选条件:</strong> 提示词版本 "${escapeHtml(version.name)}"
                </div>
                ${historyContent}
            </div>
            <div class="ai-modal-footer">
                <button class="ai-back-to-history" style="margin-right: auto; padding: 8px 16px; border: 1px solid #ddd; border-radius: 4px; background: #fff; cursor: pointer;">返回全部历史</button>
                <button class="ai-modal-close-btn" style="padding: 8px 16px; border: 1px solid #ddd; border-radius: 4px; background: #1a73e8; color: #fff; cursor: pointer;">关闭</button>
            </div>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        const closeBtns = modal.querySelectorAll('.ai-modal-close, .ai-modal-close-btn');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => overlay.remove());
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });

        // 返回全部历史
        modal.querySelector('.ai-back-to-history').addEventListener('click', () => {
            overlay.remove();
            showHistoryModal();
        });

        // 复制按钮
        modal.querySelectorAll('.ai-filtered-copy-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.ai-filtered-analysis-item');
                if (item && item.dataset.result) {
                    try {
                        const result = decodeURIComponent(atob(item.dataset.result));
                        navigator.clipboard.writeText(result).then(() => {
                            showSuccessMessage('已复制 Markdown 格式的分析内容');
                        }).catch(() => {
                            const textarea = document.createElement('textarea');
                            textarea.value = result;
                            document.body.appendChild(textarea);
                            textarea.select();
                            document.execCommand('copy');
                            document.body.removeChild(textarea);
                            showSuccessMessage('已复制 Markdown 格式的分析内容');
                        });
                    } catch (err) {
                        showSuccessMessage('复制失败', true);
                    }
                }
            });
        });

        // 导出按钮
        modal.querySelectorAll('.ai-filtered-export-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.ai-filtered-analysis-item');
                const markdownDiv = item.querySelector('.ai-markdown-content');
                if (markdownDiv) {
                    exportToClipboard(markdownDiv);
                }
            });
        });

        // 删除按钮
        modal.querySelectorAll('.ai-filtered-delete-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const answerId = btn.dataset.answerId;
                const analysisId = btn.dataset.analysisId;
                const confirmed = await showConfirmDialog({
                    title: '删除分析记录',
                    message: '删除后无法恢复，确定要删除这条分析记录吗？',
                    confirmText: '删除',
                    type: 'danger'
                });
                if (!confirmed) return;
                deleteAnalysis(answerId, analysisId);
                // 局部更新，保留滚动位置，不重建整个弹窗
                const item = btn.closest('.ai-filtered-analysis-item');
                const article = btn.closest('.ai-filtered-article');
                if (item) item.remove();
                if (article && !article.querySelector('.ai-filtered-analysis-item')) {
                    article.remove();
                }
                const remaining = modal.querySelectorAll('.ai-filtered-analysis-item').length;
                const articleCount = modal.querySelectorAll('.ai-filtered-article').length;
                const statsEl = modal.querySelector('.ai-history-stats');
                if (statsEl) statsEl.textContent = `${articleCount} 篇文章，${remaining} 条分析`;
                if (remaining === 0) {
                    const listEl = modal.querySelector('.ai-modal-body');
                    if (listEl) listEl.innerHTML = '<div class="ai-history-empty">该版本下的分析记录已全部删除</div>';
                }
                showSuccessMessage('分析记录已删除');
            });
        });
    }

    /**
     * 显示提示消息
     */
    function showSuccessMessage(messageText = '文章已复制到剪贴板', isError = false) {
        const existing = document.querySelector('.ai-toast');
        if (existing) existing.remove();

        const type = isError ? 'error' : 'success';
        const icon = isError ? '✗' : '✓';

        const toast = document.createElement('div');
        toast.className = `ai-toast ${type}`;
        toast.innerHTML = `<span class="ai-toast-icon">${icon}</span><span>${escapeHtml(messageText)}</span>`;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'toastOut 0.25s ease forwards';
            setTimeout(() => toast.remove(), 250);
        }, 2000);
    }

    function showConfirmDialog({ title, message, confirmText = '确定', cancelText = '取消', type = 'warn' }) {
        return new Promise((resolve) => {
            const iconMap = { warn: '⚠', danger: '🗑', info: 'ℹ' };
            const btnClass = type === 'danger' ? 'danger' : 'primary';

            const overlay = document.createElement('div');
            overlay.className = 'ai-confirm-overlay';
            overlay.innerHTML = `
                <div class="ai-confirm-dialog">
                    <div class="ai-confirm-body">
                        <div class="ai-confirm-icon ${type}">${iconMap[type] || '⚠'}</div>
                        <div class="ai-confirm-title">${escapeHtml(title)}</div>
                        <div class="ai-confirm-message">${escapeHtml(message)}</div>
                    </div>
                    <div class="ai-confirm-footer">
                        <button class="ai-confirm-btn ai-confirm-cancel">${escapeHtml(cancelText)}</button>
                        <button class="ai-confirm-btn ${btnClass} ai-confirm-ok">${escapeHtml(confirmText)}</button>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);

            const close = (result) => { overlay.remove(); resolve(result); };
            overlay.querySelector('.ai-confirm-cancel').addEventListener('click', () => close(false));
            overlay.querySelector('.ai-confirm-ok').addEventListener('click', () => close(true));
            overlay.addEventListener('click', (e) => { if (e.target === overlay) close(false); });
        });
    }

    // ========== 通知气泡 ==========

    let notifyBubbleEl = null;
    let notifyPanelEl = null;

    function createNotifyBubble() {
        if (notifyBubbleEl) return;

        notifyBubbleEl = document.createElement('div');
        notifyBubbleEl.className = 'ai-notify-bubble hidden';
        notifyBubbleEl.innerHTML = `
            <span class="ai-notify-bubble-icon">AI</span>
            <span class="ai-notify-badge empty">0</span>
            <span class="ai-notify-running empty"><span class="ai-notify-running-spinner"></span></span>
        `;
        document.body.appendChild(notifyBubbleEl);

        notifyPanelEl = document.createElement('div');
        notifyPanelEl.className = 'ai-notify-panel';
        document.body.appendChild(notifyPanelEl);

        notifyBubbleEl.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = notifyPanelEl.classList.contains('open');
            if (isOpen) {
                notifyPanelEl.classList.remove('open');
            } else {
                renderNotifyPanel();
                notifyPanelEl.classList.add('open');
            }
        });

        document.addEventListener('click', (e) => {
            if (notifyPanelEl.classList.contains('open') &&
                !notifyPanelEl.contains(e.target) &&
                !notifyBubbleEl.contains(e.target)) {
                notifyPanelEl.classList.remove('open');
            }
        });

        bgTaskManager.onUpdate(updateNotifyBubble);
        updateNotifyBubble();
    }

    function updateNotifyBubble() {
        if (!notifyBubbleEl) return;
        const unread = bgTaskManager.getUnreadCount();
        const running = bgTaskManager.getRunningCount();
        const total = bgTaskManager.getTotalCount();

        if (total === 0) {
            notifyBubbleEl.classList.add('hidden');
        } else {
            notifyBubbleEl.classList.remove('hidden');
        }

        notifyBubbleEl.classList.toggle('has-unread', unread > 0);

        const badge = notifyBubbleEl.querySelector('.ai-notify-badge');
        badge.textContent = unread;
        badge.classList.toggle('empty', unread === 0);

        const runningEl = notifyBubbleEl.querySelector('.ai-notify-running');
        runningEl.classList.toggle('empty', running === 0);

        if (notifyPanelEl && notifyPanelEl.classList.contains('open')) {
            renderNotifyPanel();
        }
    }

    function renderNotifyPanel() {
        if (!notifyPanelEl) return;
        const tasks = bgTaskManager.getAllTasks();
        const unread = bgTaskManager.getUnreadCount();

        let listHtml = '';
        if (tasks.length === 0) {
            listHtml = '<div class="ai-notify-panel-empty">暂无分析任务</div>';
        } else {
            listHtml = tasks.map(t => {
                const statusClass = t.status === 'running' ? 'running' : (t.status === 'done' ? 'done' : 'error');
                const statusLabel = t.status === 'running' ? '分析中...' : (t.status === 'done' ? '已完成' : '失败');
                const unreadClass = (t.status === 'done' && !t.read) ? 'unread' : '';
                const time = formatRelativeTime(t.timestamp);
                const preview = t.title || t.contentPreview || t.answerId;
                return `
                    <div class="ai-notify-task ${unreadClass}" data-task-id="${t.id}">
                        <div class="ai-notify-task-header">
                            <span class="ai-notify-task-status ${statusClass}" title="${statusLabel}"></span>
                            <div class="ai-notify-task-info">
                                <div class="ai-notify-task-prompt">${escapeHtml(t.promptName)}</div>
                                <div class="ai-notify-task-preview" title="${escapeHtml(preview)}">${escapeHtml(preview)}</div>
                            </div>
                            <span class="ai-notify-task-time">${time}</span>
                        </div>
                        <div class="ai-notify-task-body">
                            ${t.status === 'done' ? `
                                <div class="ai-notify-task-result ai-markdown-content">
                                    ${typeof marked !== 'undefined' ? marked.parse(t.result || '') : escapeHtml(t.result || '')}
                                </div>
                            ` : ''}
                            ${t.status === 'error' ? `<div style="color:#d32f2f;font-size:12px;padding:8px 0;">${escapeHtml(t.error || '分析失败')}</div>` : ''}
                            <div class="ai-notify-task-actions">
                                ${t.status === 'done' ? `
                                    <button class="ai-notify-task-action view" data-action="view" data-answer-id="${t.answerId}">查看详情</button>
                                    <button class="ai-notify-task-action" data-action="copy" data-task-id="${t.id}">复制</button>
                                ` : ''}
                                ${t.status === 'running' ? `<button class="ai-notify-task-action" data-action="cancel" data-task-id="${t.id}">停止分析</button>` : ''}
                                <button class="ai-notify-task-action del" data-action="remove" data-task-id="${t.id}">删除</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        notifyPanelEl.innerHTML = `
            <div class="ai-notify-panel-header">
                <div class="ai-notify-panel-title">
                    AI 分析通知
                    ${unread > 0 ? `<span style="font-size:12px;color:#1a73e8;font-weight:normal;">${unread} 条未读</span>` : ''}
                </div>
                <div class="ai-notify-panel-actions">
                    ${unread > 0 ? '<button class="ai-notify-panel-btn" data-action="read-all">全部已读</button>' : ''}
                    ${tasks.length > 0 ? '<button class="ai-notify-panel-btn clear" data-action="clear">清除已完成</button>' : ''}
                </div>
            </div>
            <div class="ai-notify-panel-list">${listHtml}</div>
        `;

        notifyPanelEl.querySelector('[data-action="read-all"]')?.addEventListener('click', () => {
            bgTaskManager.markAllRead();
        });
        notifyPanelEl.querySelector('[data-action="clear"]')?.addEventListener('click', async () => {
            const allTasks = bgTaskManager.getAllTasks();
            const doneCount = allTasks.filter(t => t.status === 'done' || t.status === 'error').length;
            if (doneCount === 0) {
                showSuccessMessage('没有已完成的任务可清除', true);
                return;
            }
            const confirmed = await showConfirmDialog({
                title: '清除已完成',
                message: `将从此面板清除 ${doneCount} 条已完成/失败的任务（已保存的分析结果仍可在「历史记录」中查看）。确定清除吗？`,
                confirmText: '清除',
                type: 'danger'
            });
            if (!confirmed) return;
            bgTaskManager.clearCompleted();
        });

        notifyPanelEl.querySelectorAll('.ai-notify-task-header').forEach(header => {
            header.addEventListener('click', () => {
                const card = header.closest('.ai-notify-task');
                const taskId = card.dataset.taskId;
                const task = bgTaskManager.tasks.get(taskId);
                if (!task) return;

                if (task.status === 'done') {
                    bgTaskManager.markAsRead(taskId);
                    notifyPanelEl.classList.remove('open');
                    const articleData = getAnalyzedResult(task.answerId);
                    if (articleData) {
                        showUnifiedAIModal(articleData.content || '', task.answerId, articleData);
                    } else {
                        showSuccessMessage('该分析记录已被删除', true);
                    }
                } else {
                    card.classList.toggle('expanded');
                }
            });
        });

        notifyPanelEl.querySelectorAll('[data-action="remove"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                bgTaskManager.removeTask(btn.dataset.taskId);
            });
        });

        notifyPanelEl.querySelectorAll('[data-action="cancel"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                bgTaskManager.cancelTask(btn.dataset.taskId);
                showSuccessMessage('已停止该后台分析');
            });
        });

        notifyPanelEl.querySelectorAll('[data-action="copy"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const task = bgTaskManager.tasks.get(btn.dataset.taskId);
                if (task && task.result) {
                    navigator.clipboard.writeText(task.result).then(() => showSuccessMessage('已复制'));
                }
            });
        });

        notifyPanelEl.querySelectorAll('[data-action="view"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const answerId = btn.dataset.answerId;
                const articleData = getAnalyzedResult(answerId);
                if (articleData) {
                    notifyPanelEl.classList.remove('open');
                    showUnifiedAIModal(articleData.content || '', answerId, articleData);
                } else {
                    showSuccessMessage('未找到该分析记录', true);
                }
            });
        });
    }

    function formatRelativeTime(ts) {
        const diff = Date.now() - ts;
        if (diff < 60000) return '刚刚';
        if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';
        if (diff < 86400000) return Math.floor(diff / 3600000) + ' 小时前';
        return new Date(ts).toLocaleDateString('zh-CN');
    }

    /**
     * 更新按钮位置
     */
    function updateButtonPositions() {
        if (!window.zhihuCopyButtons || window.zhihuCopyButtons.size === 0) return;

        const viewportHeight = window.innerHeight;
        const viewportTop = window.scrollY;
        const viewportBottom = viewportTop + viewportHeight;

        window.zhihuCopyButtons.forEach((data, id) => {
            const { copyButton, exportButton, aiButton, listItem } = data;

            // 检查元素是否仍在DOM中
            if (!document.contains(listItem)) {
                window.zhihuCopyButtons.delete(id);
                return;
            }

            const rect = listItem.getBoundingClientRect();
            const itemTop = rect.top + window.scrollY;
            const itemBottom = itemTop + rect.height;

            let hasContentAbove = false;
            window.zhihuCopyButtons.forEach((otherData, otherId) => {
                if (id !== otherId) {
                    const otherRect = otherData.listItem.getBoundingClientRect();
                    const otherTop = otherRect.top + window.scrollY;
                    if (otherTop < itemTop && otherTop > viewportTop) {
                        hasContentAbove = true;
                    }
                }
            });

            if (itemTop < viewportBottom && itemBottom > viewportTop && !hasContentAbove) {
                const topPosition = Math.max(0, viewportTop - itemTop);
                const adjustedTopPosition = Math.max(topPosition, NAVBAR_HEIGHT - rect.top);
                copyButton.style.transform = `translateY(${adjustedTopPosition}px)`;
                exportButton.style.transform = `translateY(${adjustedTopPosition}px)`;
                if (aiButton) aiButton.style.transform = `translateY(${adjustedTopPosition}px)`;
            } else {
                copyButton.style.transform = 'translateY(0)';
                exportButton.style.transform = 'translateY(0)';
                if (aiButton) aiButton.style.transform = 'translateY(0)';
            }
        });
    }

    /**
     * 处理新内容
     */
    function handleNewContent() {
        const contentItems = document.querySelectorAll('.ContentItem');
        let newItemsFound = false;

        contentItems.forEach(item => {
            if (!processedItems.has(item) && !item.querySelector('button[data-zop-copy]')) {
                createCopyButton(item);
                newItemsFound = true;
            }
        });

        if (newItemsFound) {
            console.log('处理了新的内容项');
            updateButtonPositions();
        }
    }

    /**
     * 设置网络请求监控
     */
    function setupRequestMonitoring() {
        // 使用unsafeWindow拦截fetch请求
        const originalFetch = unsafeWindow.fetch;

        // 知乎的埋点 / 性能监控 / 崩溃上报 / 广告 / HTTPDNS 等请求。
        // 这些请求常被浏览器的广告拦截扩展拦掉(net::ERR_BLOCKED_BY_CLIENT)，
        // 知乎自身又未捕获异常，于是控制台刷出大量
        // "Uncaught (in promise) TypeError: Failed to fetch"。
        // 这里直接返回一个伪造的成功响应、不真正发起请求，
        // 既消除报错噪音、又顺带屏蔽了这些埋点。
        const NOISE_PATTERNS = [
            'zhihu-web-analytics.zhihu.com', // za/logs 埋点
            'apm.zhihu.com',                 // 性能监控
            'crash2.zhihu.com',              // 崩溃上报(sentry/raven)
            'datahub.zhihu.com',             // 数据采集(/collector/zlab)
            '/collector/',                   // 各类采集端点(datahub/apm 等)，通用兜底
            '/zbst/events',                  // 行为事件上报
            'commercial_api/banners',        // 广告 banner
            '/resolv?host=',                 // HTTPDNS（若走 XHR 则拦不到，忽略即可）
        ];

        // 需要触发"复制/AI分析"二次处理的知乎内容接口
        const CONTENT_PATTERNS = ['/api/', '/question/', '/answer/', '/articles/', '/zvideo/'];

        unsafeWindow.fetch = function(...args) {
            // fetch 第一个参数可能是字符串，也可能是 Request 对象
            const input = args[0];
            const url = typeof input === 'string'
                ? input
                : (input && typeof input.url === 'string' ? input.url : '');

            // 1) 埋点/上报/广告：静默返回伪造成功响应，不真正发请求
            if (url && NOISE_PATTERNS.some(p => url.includes(p))) {
                return Promise.resolve(new Response('{}', {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' },
                }));
            }

            // 2) 知乎内容接口：请求成功后触发新内容处理
            if (url && CONTENT_PATTERNS.some(p => url.includes(p))) {
                return originalFetch.apply(this, args).then(response => {
                    // 克隆后读取，避免消费原始 body
                    response.clone().text().then(() => {
                        setTimeout(handleNewContent, 500);
                        setTimeout(handleNewContent, 1000);
                        setTimeout(handleNewContent, 2000);
                    }).catch(() => {});
                    return response;
                }).catch(err => {
                    // 原始请求失败时保持与原生一致：把错误原样抛回调用方，
                    // 脚本自身不制造额外的未处理 rejection
                    return Promise.reject(err);
                });
            }

            // 3) 其它请求：原样透传
            return originalFetch.apply(this, args);
        };

        // 同时拦截XMLHttpRequest
        const originalOpen = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function(method, url, ...args) {
            this.addEventListener('load', function() {
                if (url && (url.includes('/api/') ||
                           url.includes('/question/') ||
                           url.includes('/answer/'))) {
                    setTimeout(handleNewContent, 500);
                    setTimeout(handleNewContent, 1000);
                }
            });
            return originalOpen.apply(this, [method, url, ...args]);
        };

        console.log('网络请求监控已设置');
    }

    /**
     * 增强的MutationObserver
     */
    function setupMutationObserver() {
        const observer = new MutationObserver(function(mutations) {
            let shouldHandle = false;

            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(function(node) {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            // 检查是否包含ContentItem
                            if (node.classList?.contains('ContentItem') ||
                                node.querySelector?.('.ContentItem')) {
                                shouldHandle = true;
                            }
                        }
                    });
                }
            });

            if (shouldHandle) {
                setTimeout(handleNewContent, 100);
            }
        });

        // 监听整个document.body
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        console.log('MutationObserver已设置');
    }

    /**
     * 定期检查新内容
     */
    function startPeriodicCheck() {
        // 每3秒检查一次新内容
        setInterval(function() {
            handleNewContent();
        }, 3000);
    }

    /**
     * 初始化
     */
    function init() {
        console.log('知乎复制助手初始化开始');

        // 迁移旧版 API 配置到多模型结构（仅首次运行时执行）
        try {
            migrateOldConfig();
            normalizeModelProviders();
        } catch (e) {
            console.error('[知乎AI助手] 配置迁移失败:', e);
        }

        // 初始化后台任务管理器
        bgTaskManager.init();

        // 创建设置区域
        if (document.body) {
            checkbox = createSettingArea();
            createNotifyBubble();
        } else {
            // 如果body还不存在，等待DOM加载
            const bodyObserver = new MutationObserver(function(mutations, obs) {
                if (document.body) {
                    checkbox = createSettingArea();
                    createNotifyBubble();
                    obs.disconnect();
                }
            });
            bodyObserver.observe(document.documentElement, {
                childList: true,
                subtree: true
            });
        }

        // 处理初始内容
        handleNewContent();

        // 设置MutationObserver
        setupMutationObserver();

        // 设置滚动和窗口大小监听
        window.addEventListener('scroll', updateButtonPositions, { passive: true });
        window.addEventListener('resize', updateButtonPositions, { passive: true });

        // 启动定期检查
        startPeriodicCheck();

        // 定期更新按钮位置
        buttonUpdateInterval = setInterval(updateButtonPositions, 500);

        console.log('知乎复制助手初始化完成');
    }

    // 立即设置请求监控（在document-start时）
    setupRequestMonitoring();

    // 等待DOM准备就绪后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // 如果脚本加载较晚，直接初始化
        setTimeout(init, 0);
    }

    // 额外的保险：在window.load时再次检查
    window.addEventListener('load', function() {
        setTimeout(handleNewContent, 1000);
    });
})();
