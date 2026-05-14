// FAQデータ（日本語翻訳版）
const faqData = [
    {
        category: "一般",
        questions: [
            {
                question: "Bobとは何ですか？",
                answer: "Bobは、コードの記述、既存コードのリファクタリング、さまざまなタスクの実行を支援するAI搭載のコーディングコンパニオンです。Bobの機能は、カスタムモードと指示で拡張できます。"
            },
            {
                question: "Bobはどのように動作しますか？",
                answer: `Bobは大規模言語モデル（LLM）を使用してリクエストを理解し、アクションに変換します。以下のことができます：
                <ul>
                    <li>プロジェクト内のファイルの読み書き</li>
                    <li>ターミナルでのコマンド実行</li>
                    <li>インターネットの閲覧（有効な場合）</li>
                    <li>Model Context Protocol（MCP）を介した外部ツールの使用</li>
                </ul>
                チャットインターフェースを通じてBobとやり取りし、提案されたアクションを確認・承認します。`
            },
            {
                question: "Bobは何ができますか？",
                answer: `Bobは以下を含むさまざまなコーディングタスクを支援できます：
                <ul>
                    <li>自然言語の説明からコードを生成</li>
                    <li>既存コードのリファクタリング</li>
                    <li>バグの修正</li>
                    <li>ドキュメントの作成</li>
                    <li>コードの説明</li>
                    <li>コードベースに関する質問への回答</li>
                    <li>反復的なタスクの自動化</li>
                    <li>新しいファイルとプロジェクトの作成</li>
                </ul>`
            },
            {
                question: "Bobで処理できないデータタイプはありますか？",
                answer: `以下のデータタイプはBobで処理しないでください：
                <ul>
                    <li>SPI</li>
                    <li>個人健康情報（PHI）</li>
                    <li>輸出規制対象（ITAR、APPなど）</li>
                    <li>規制対象の金融データ（銀行番号、PAN、非公開の金融データ）</li>
                </ul>`
            },
            {
                question: "Bobを使用するリスクは何ですか？",
                answer: `Bobは強力なツールであり、責任を持って使用することが重要です。以下を覚えておいてください：
                <ul>
                    <li><strong>Bobは間違いを犯す可能性があります。</strong> 承認する前に、Bobの提案する変更を常に慎重に確認してください。</li>
                    <li><strong>Bobはコマンドを実行できます。</strong> 特に自動承認を使用している場合は、Bobにコマンドの実行を依頼する際は注意してください。</li>
                </ul>`
            }
        ]
    },
    {
        category: "使い方",
        questions: [
            {
                question: "新しいタスクを開始するにはどうすればよいですか？",
                answer: "Bobパネルを開き、チャットボックスにタスクを入力します。Bobに何をしてほしいかを明確かつ具体的に伝えてください。"
            },
            {
                question: "モード間を切り替えるにはどうすればよいですか？",
                answer: "チャット入力エリアのドロップダウンメニューを使用して別のモードを選択するか、<code>/</code>コマンドを使用して特定のモードに切り替えます。"
            },
            {
                question: "ツールとは何ですか？どのように使用しますか？",
                answer: "ツールは、Bobがシステムとやり取りする方法です。Bobは自動的に適切なツールを選択して使用し、タスクを完了します。ツールを直接呼び出す必要はありません。各ツールの使用を承認または拒否するよう求められます。"
            },
            {
                question: "コンテキストメンションとは何ですか？",
                answer: "コンテキストメンションは、ファイル、フォルダ、問題など、プロジェクトに関する特定の情報をBobに提供する方法です。<code>@</code>記号の後にメンションしたい項目を続けます（例：<code>@/src/file.ts</code>、<code>@problems</code>）。"
            },
            {
                question: "Bobはターミナルでコマンドを実行できますか？",
                answer: "はい、Bobはコマンドを実行できます。コマンドの自動承認を有効にしていない限り、各コマンドを承認するよう求められます。コマンドの自動承認には十分注意してください。"
            },
            {
                question: "Bobにフィードバックを提供するにはどうすればよいですか？",
                answer: "Bobの提案するアクションを承認または拒否することでフィードバックを提供できます。フィードバックフィールドを使用して追加のフィードバックを提供することもできます。"
            },
            {
                question: "Bobの動作をカスタマイズできますか？",
                answer: `はい、Bobはいくつかの方法でカスタマイズできます：
                <ul>
                    <li><strong>カスタム指示：</strong> すべてのモードに適用される一般的な指示、またはモード固有の指示を提供</li>
                    <li><strong>カスタムモード：</strong> カスタマイズされたプロンプトと一部のツール権限を持つ独自のモードを作成</li>
                    <li><strong>Bobルール：</strong> プロジェクトのルートにある<code>.bob/rules/</code>フォルダにマークダウンルールファイルを作成して追加のガイドラインを提供</li>
                    <li><strong>設定：</strong> 自動承認、差分編集など、さまざまな設定を調整</li>
                </ul>`
            },
            {
                question: "Bobには自動承認設定がありますか？",
                answer: "はい、Bobには有効にするとアクションを自動的に承認するいくつかの設定があります。"
            }
        ]
    },
    {
        category: "高度な機能",
        questions: [
            {
                question: "MCP（Model Context Protocol）とは何ですか？",
                answer: "MCPは、Bobが外部サーバーと通信し、カスタムツールとリソースで機能を拡張できるようにするプロトコルです。"
            },
            {
                question: "独自のMCPサーバーを作成できますか？",
                answer: "はい、独自のMCPサーバーを作成して、Bobにカスタム機能を追加できます。"
            }
        ]
    },
    {
        category: "トラブルシューティング",
        questions: [
            {
                question: "Bobが応答しません。どうすればよいですか？",
                answer: `以下を確認してください：
                <ul>
                    <li>APIキーが正しく、期限切れでないことを確認してください。</li>
                    <li>インターネット接続を確認してください。</li>
                    <li>VS Codeを再起動してみてください。</li>
                </ul>`
            },
            {
                question: "Bobが望まない変更を加えました。元に戻すにはどうすればよいですか？",
                answer: "BobはVS Codeの組み込みファイル編集機能を使用します。標準の「元に戻す」コマンド（Ctrl/Cmd + Z）を使用して変更を元に戻すことができます。チェックポイントを使用してファイルに加えられた変更を元に戻すこともできます。"
            }
        ]
    }
];

// FAQをDOMに描画
function renderFAQ() {
    const container = document.getElementById('faq-container');
    container.innerHTML = '';

    faqData.forEach(category => {
        const categorySection = document.createElement('section');
        categorySection.className = 'faq-category';

        const categoryTitle = document.createElement('h2');
        categoryTitle.className = 'category-title';
        categoryTitle.textContent = category.category;
        categorySection.appendChild(categoryTitle);

        category.questions.forEach((item, index) => {
            const faqItem = document.createElement('div');
            faqItem.className = 'faq-item';
            faqItem.dataset.category = category.category;
            faqItem.dataset.index = index;

            const questionButton = document.createElement('button');
            questionButton.className = 'faq-question';
            questionButton.setAttribute('aria-expanded', 'false');
            
            const questionText = document.createElement('span');
            questionText.textContent = item.question;
            
            const icon = document.createElement('span');
            icon.className = 'faq-icon';
            icon.textContent = '▼';
            icon.setAttribute('aria-hidden', 'true');
            
            questionButton.appendChild(questionText);
            questionButton.appendChild(icon);

            const answerDiv = document.createElement('div');
            answerDiv.className = 'faq-answer';
            
            const answerContent = document.createElement('div');
            answerContent.className = 'faq-answer-content';
            answerContent.innerHTML = item.answer;
            
            answerDiv.appendChild(answerContent);

            questionButton.addEventListener('click', () => {
                toggleAnswer(faqItem, questionButton);
            });

            faqItem.appendChild(questionButton);
            faqItem.appendChild(answerDiv);
            categorySection.appendChild(faqItem);
        });

        container.appendChild(categorySection);
    });
}

// アコーディオンの開閉
function toggleAnswer(faqItem, button) {
    const isActive = faqItem.classList.contains('active');
    
    if (isActive) {
        faqItem.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
    } else {
        faqItem.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
    }
}

// 検索機能
function handleSearch(searchTerm) {
    const normalizedSearch = searchTerm.toLowerCase().trim();
    const faqItems = document.querySelectorAll('.faq-item');
    let visibleCount = 0;

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question span').textContent.toLowerCase();
        const answer = item.querySelector('.faq-answer-content').textContent.toLowerCase();
        
        if (question.includes(normalizedSearch) || answer.includes(normalizedSearch)) {
            item.classList.remove('hidden');
            visibleCount++;
        } else {
            item.classList.add('hidden');
            item.classList.remove('active');
            const button = item.querySelector('.faq-question');
            if (button) {
                button.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // カテゴリの表示/非表示
    const categories = document.querySelectorAll('.faq-category');
    categories.forEach(category => {
        const visibleItems = category.querySelectorAll('.faq-item:not(.hidden)');
        if (visibleItems.length === 0) {
            category.style.display = 'none';
        } else {
            category.style.display = 'block';
        }
    });

    // 検索結果なしメッセージ
    const existingNoResults = document.querySelector('.no-results');
    if (existingNoResults) {
        existingNoResults.remove();
    }

    if (visibleCount === 0 && normalizedSearch !== '') {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.innerHTML = `
            <h2>検索結果が見つかりませんでした</h2>
            <p>「${searchTerm}」に一致する質問はありません。</p>
        `;
        document.getElementById('faq-container').appendChild(noResults);
    }
}

// ダークモード切替
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    // 保存されたテーマを読み込む
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(themeIcon, savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(themeIcon, newTheme);
    });
}

function updateThemeIcon(iconElement, theme) {
    iconElement.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    renderFAQ();
    initThemeToggle();

    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
        handleSearch(e.target.value);
    });
});

// Made with Bob
