// components/Sidebar.js
export default function Sidebar() {
    return (
        <aside className="sidebar">
            <h3>Quick Links</h3>
            <ul>
                <li>
                    <a href="https://www.contentful.com" target="_blank" rel="noreferrer">
                        Contentful
                    </a>
                </li>
                <li>
                    <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer">
                        Next.js Docs
                    </a>
                </li>
                <li>
                    <a href="https://gitlab.com" target="_blank" rel="noreferrer">
                        GitLab
                    </a>
                </li>
            </ul>
        </aside>
    );
}
