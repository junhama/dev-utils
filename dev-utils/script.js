// dev-utils JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Tab switching
    const tabs = document.querySelectorAll('.tab');
    const panels = document.querySelectorAll('.tool-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Hide all panels
            panels.forEach(p => p.classList.remove('active'));

            // Add active class to clicked tab
            tab.classList.add('active');

            // Show corresponding panel
            const tool = tab.getAttribute('data-tool');
            document.getElementById(tool).classList.add('active');
        });
    });

    // ===== JSON Formatter/Validator =====
    const jsonInput = document.getElementById('json-input');
    const jsonOutput = document.getElementById('json-output');
    const jsonStatus = document.getElementById('json-status');

    document.getElementById('json-format').addEventListener('click', () => {
        try {
            const obj = JSON.parse(jsonInput.value);
            jsonOutput.value = JSON.stringify(obj, null, 2);
            jsonStatus.textContent = '整形完了';
            jsonStatus.className = 'status success';
        } catch (e) {
            jsonOutput.value = '';
            jsonStatus.textContent = 'エラー: ' + e.message;
            jsonStatus.className = 'status error';
        }
    });

    document.getElementById('json-minify').addEventListener('click', () => {
        try {
            const obj = JSON.parse(jsonInput.value);
            jsonOutput.value = JSON.stringify(obj);
            jsonStatus.textContent = '圧縮完了';
            jsonStatus.className = 'status success';
        } catch (e) {
            jsonOutput.value = '';
            jsonStatus.textContent = 'エラー: ' + e.message;
            jsonStatus.className = 'status error';
        }
    });

    document.getElementById('json-validate').addEventListener('click', () => {
        try {
            JSON.parse(jsonInput.value);
            jsonOutput.value = 'Valid JSON';
            jsonStatus.textContent = '有効なJSONです';
            jsonStatus.className = 'status success';
        } catch (e) {
            jsonOutput.value = '';
            jsonStatus.textContent = 'エラー: ' + e.message;
            jsonStatus.className = 'status error';
        }
    });

    document.getElementById('json-clear').addEventListener('click', () => {
        jsonInput.value = '';
        jsonOutput.value = '';
        jsonStatus.textContent = '';
    });

    // ===== Base64 Encoder/Decoder =====
    const base64Input = document.getElementById('base64-input');
    const base64Output = document.getElementById('base64-output');
    const base64Status = document.getElementById('base64-status');

    document.getElementById('base64-encode').addEventListener('click', () => {
        try {
            base64Output.value = btoa(unescape(encodeURIComponent(base64Input.value)));
            base64Status.textContent = 'エンコード完了';
            base64Status.className = 'status success';
        } catch (e) {
            base64Output.value = '';
            base64Status.textContent = 'エラー: ' + e.message;
            base64Status.className = 'status error';
        }
    });

    document.getElementById('base64-decode').addEventListener('click', () => {
        try {
            base64Output.value = decodeURIComponent(escape(atob(base64Input.value)));
            base64Status.textContent = 'デコード完了';
            base64Status.className = 'status success';
        } catch (e) {
            base64Output.value = '';
            base64Status.textContent = 'エラー: ' + e.message;
            base64Status.className = 'status error';
        }
    });

    document.getElementById('base64-clear').addEventListener('click', () => {
        base64Input.value = '';
        base64Output.value = '';
        base64Status.textContent = '';
    });

    // ===== URL Encoder/Decoder =====
    const urlInput = document.getElementById('url-input');
    const urlOutput = document.getElementById('url-output');
    const urlStatus = document.getElementById('url-status');
    const urlParams = document.getElementById('url-params');

    document.getElementById('url-encode').addEventListener('click', () => {
        try {
            urlOutput.value = encodeURIComponent(urlInput.value);
            urlStatus.textContent = 'エンコード完了';
            urlStatus.className = 'status success';
            urlParams.classList.add('hidden');
        } catch (e) {
            urlOutput.value = '';
            urlStatus.textContent = 'エラー: ' + e.message;
            urlStatus.className = 'status error';
        }
    });

    document.getElementById('url-decode').addEventListener('click', () => {
        try {
            urlOutput.value = decodeURIComponent(urlInput.value);
            urlStatus.textContent = 'デコード完了';
            urlStatus.className = 'status success';
            urlParams.classList.add('hidden');
        } catch (e) {
            urlOutput.value = '';
            urlStatus.textContent = 'エラー: ' + e.message;
            urlStatus.className = 'status error';
        }
    });

    document.getElementById('url-parse').addEventListener('click', () => {
        try {
            const url = new URL(urlInput.value);
            urlOutput.value = url.toString();
            const params = new URLSearchParams(url.search);
            const tbody = urlParams.querySelector('tbody');
            tbody.innerHTML = '';
            params.forEach((value, key) => {
                const row = document.createElement('tr');
                row.innerHTML = `<td>${key}</td><td>${value}</td>`;
                tbody.appendChild(row);
            });
            urlParams.classList.remove('hidden');
            urlStatus.textContent = '解析完了';
            urlStatus.className = 'status success';
        } catch (e) {
            urlStatus.textContent = '有効なURLを入力してください: ' + e.message;
            urlStatus.className = 'status error';
            urlParams.classList.add('hidden');
        }
    });

    document.getElementById('url-clear').addEventListener('click', () => {
        urlInput.value = '';
        urlOutput.value = '';
        urlStatus.textContent = '';
        urlParams.classList.add('hidden');
    });

    // ===== Timestamp Converter =====
    const tsOutput = document.getElementById('ts-output');
    const tsStatus = document.getElementById('ts-status');

    document.getElementById('ts-from-unix').addEventListener('click', () => {
        const input = document.getElementById('ts-unix').value.trim();
        if (!input) {
            tsOutput.value = '';
            tsStatus.textContent = 'タイムスタンプを入力してください';
            tsStatus.className = 'status error';
            return;
        }
        const timestamp = parseInt(input, 10);
        if (isNaN(timestamp)) {
            tsOutput.value = '';
            tsStatus.textContent = '無効なタイムスタンプ';
            tsStatus.className = 'status error';
            return;
        }
        const date = new Date(timestamp * 1000);
        tsOutput.value = date.toISOString() + '\n' + date.toLocaleString('ja-JP');
        tsStatus.textContent = '変換完了';
        tsStatus.className = 'status success';
    });

    document.getElementById('ts-from-unix-ms').addEventListener('click', () => {
        const input = document.getElementById('ts-unix-ms').value.trim();
        if (!input) {
            tsOutput.value = '';
            tsStatus.textContent = 'タイムスタンプを入力してください';
            tsStatus.className = 'status error';
            return;
        }
        const timestamp = parseInt(input, 10);
        if (isNaN(timestamp)) {
            tsOutput.value = '';
            tsStatus.textContent = '無効なタイムスタンプ';
            tsStatus.className = 'status error';
            return;
        }
        const date = new Date(timestamp);
        tsOutput.value = date.toISOString() + '\n' + date.toLocaleString('ja-JP');
        tsStatus.textContent = '変換完了';
        tsStatus.className = 'status success';
    });

    document.getElementById('ts-to-unix').addEventListener('click', () => {
        const input = document.getElementById('ts-datetime').value;
        if (!input) {
            tsOutput.value = '';
            tsStatus.textContent = '日時を入力してください';
            tsStatus.className = 'status error';
            return;
        }
        const date = new Date(input);
        if (isNaN(date.getTime())) {
            tsOutput.value = '';
            tsStatus.textContent = '無効な日付';
            tsStatus.className = 'status error';
            return;
        }
        const unixSec = Math.floor(date.getTime() / 1000);
        const unixMs = date.getTime();
        tsOutput.value = `Unix (秒): ${unixSec}\nUnix (ミリ秒): ${unixMs}`;
        tsStatus.textContent = '変換完了';
        tsStatus.className = 'status success';
    });

    document.getElementById('ts-now').addEventListener('click', () => {
        const now = new Date();
        const unixSec = Math.floor(now.getTime() / 1000);
        const unixMs = now.getTime();
        tsOutput.value = `Unix (秒): ${unixSec}\nUnix (ミリ秒): ${unixMs}\n${now.toISOString()}`;
        tsStatus.textContent = '現在時刻を取得しました';
        tsStatus.className = 'status success';
    });

    document.getElementById('ts-copy').addEventListener('click', () => {
        if (tsOutput.value) {
            navigator.clipboard.writeText(tsOutput.value);
            tsStatus.textContent = 'コピーしました';
            tsStatus.className = 'status success';
        }
    });

    // ===== Regex Tester =====
    const regexPattern = document.getElementById('regex-pattern');
    const regexTest = document.getElementById('regex-test');
    const regexOutput = document.getElementById('regex-output');
    const regexStatus = document.getElementById('regex-status');
    const regexMatches = document.getElementById('regex-matches');

    document.getElementById('regex-test-btn').addEventListener('click', () => {
        const pattern = regexPattern.value;
        const testText = regexTest.value;

        if (!pattern) {
            regexOutput.innerHTML = '';
            regexStatus.textContent = '正規表現パターンを入力してください';
            regexStatus.className = 'status error';
            regexMatches.classList.add('hidden');
            return;
        }

        if (!testText) {
            regexOutput.innerHTML = '';
            regexStatus.textContent = 'テスト文字列を入力してください';
            regexStatus.className = 'status error';
            regexMatches.classList.add('hidden');
            return;
        }

        try {
            let flags = '';
            if (document.getElementById('regex-g').checked) flags += 'g';
            if (document.getElementById('regex-i').checked) flags += 'i';
            if (document.getElementById('regex-m').checked) flags += 'm';

            const regex = new RegExp(pattern, flags);
            const matches = testText.match(regex);

            if (matches) {
                regexOutput.innerHTML = `<span class="match-result">マッチしました: ${matches.length} 件</span>`;
                regexStatus.textContent = 'マッチ成功';
                regexStatus.className = 'status success';

                // Show matches list
                const ul = regexMatches.querySelector('ul');
                ul.innerHTML = '';
                matches.forEach((match, index) => {
                    const li = document.createElement('li');
                    li.textContent = `[${index}] "${match}"`;
                    ul.appendChild(li);
                });
                regexMatches.classList.remove('hidden');
            } else {
                regexOutput.innerHTML = '<span class="no-match">マッチなし</span>';
                regexStatus.textContent = 'マッチなし';
                regexStatus.className = 'status';
                regexMatches.classList.add('hidden');
            }
        } catch (e) {
            regexOutput.innerHTML = '';
            regexStatus.textContent = 'エラー: ' + e.message;
            regexStatus.className = 'status error';
            regexMatches.classList.add('hidden');
        }
    });

    document.getElementById('regex-clear').addEventListener('click', () => {
        regexPattern.value = '';
        regexTest.value = '';
        regexOutput.innerHTML = '';
        regexStatus.textContent = '';
        regexMatches.classList.add('hidden');
    });
});