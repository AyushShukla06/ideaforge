import { Outlet } from 'react-router-dom';

export default function PublicLayout() {
    // Simple layout for public pages
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
}
