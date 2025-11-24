import React from 'react';
import PlatformCard from './PlatformCard';

const Dashboard = () => {
    const platforms = [
        {
            id: 1,
            name: 'Facebook',
            iconClass: 'fb-icon',
            followers: '12.5K',
            engagement: '4.2%'
        },
        {
            id: 2,
            name: 'Instagram',
            iconClass: 'ig-icon',
            followers: '45.2K',
            engagement: '8.7%'
        },
        {
            id: 3,
            name: 'TikTok',
            iconClass: 'tt-icon',
            followers: '128K',
            engagement: '15.4%'
        }
    ];

    return (
        <div className="dashboard-grid">
            {platforms.map(platform => (
                <PlatformCard
                    key={platform.id}
                    platform={platform.name}
                    iconClass={platform.iconClass}
                    initialFollowers={platform.followers}
                    initialEngagement={platform.engagement}
                />
            ))}
        </div>
    );
};

export default Dashboard;
