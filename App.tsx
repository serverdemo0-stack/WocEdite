
import React, { useState, useEffect, useCallback } from 'react';
import { Story, Tab, NewStory } from './types';
import { MOCK_STORIES } from './constants';
import { BottomNav, SideNav } from './components/BottomNav';
import LibraryView from './components/LibraryView';
import WriteView from './components/WriteView';
import StoryDetailView from './components/StoryDetailView';
import { MoonIcon, SunIcon } from './components/Icons';
import ProfileView from './components/ProfileView';

const App: React.FC = () => {
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        if (typeof window !== 'undefined' && window.localStorage) {
            const storedTheme = window.localStorage.getItem('theme');
            if (storedTheme === 'dark' || storedTheme === 'light') {
                return storedTheme;
            }
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                return 'dark';
            }
        }
        return 'light';
    });
    const [activeTab, setActiveTab] = useState<Tab>(Tab.Library);
    const [stories, setStories] = useState<Story[]>(MOCK_STORIES);
    const [selectedStory, setSelectedStory] = useState<Story | null>(null);

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(theme === 'dark' ? 'light' : 'dark');
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const handlePublish = useCallback((newStory: NewStory) => {
        const story: Story = {
            id: Date.now(),
            ...newStory,
            author: "Current User", // Placeholder
            likes: 0,
            ratings: [],
            createdAt: new Date().toISOString(),
        };
        setStories(prevStories => [story, ...prevStories]);
        setActiveTab(Tab.Library);
    }, []);

    const handleSelectStory = useCallback((story: Story) => {
        setSelectedStory(story);
    }, []);

    const handleBackToLibrary = useCallback(() => {
        setSelectedStory(null);
    }, []);

    const renderContent = () => {
        if (selectedStory) {
            return <StoryDetailView story={selectedStory} onBack={handleBackToLibrary} />;
        }
        switch (activeTab) {
            case Tab.Write:
                return <WriteView onPublish={handlePublish} />;
            case Tab.Library:
                return <LibraryView stories={stories} onSelectStory={handleSelectStory} />;
            case Tab.Profile:
                 return <ProfileView />;
            default:
                return <LibraryView stories={stories} onSelectStory={handleSelectStory} />;
        }
    };

    return (
        <div className="font-sans antialiased text-gray-900 dark:text-dark-text bg-gray-50 dark:bg-dark-bg min-h-screen">
            <div className="max-w-lg lg:max-w-7xl mx-auto lg:flex">
                 {!selectedStory && <SideNav activeTab={activeTab} setActiveTab={setActiveTab} />}
                
                <div className="flex-grow bg-white dark:bg-dark-surface min-h-screen lg:shadow-lg flex flex-col lg:border-l lg:border-r border-gray-200 dark:border-dark-border">
                    <header className="sticky top-0 bg-white/80 dark:bg-dark-surface/80 backdrop-blur-sm z-20 border-b border-gray-200 dark:border-dark-border p-4 flex justify-between items-center">
                        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                            Ibda' Falyakun
                        </h1>
                        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                        </button>
                    </header>
                    
                    <main className="flex-grow overflow-y-auto pb-20 lg:pb-0">
                        {renderContent()}
                    </main>
                    
                    {!selectedStory && (
                      <footer className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto lg:hidden z-20">
                          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
                      </footer>
                    )}
                </div>
            </div>
        </div>
    );
};

export default App;
