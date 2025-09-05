
import React from 'react';
import Card from './ui/Card';
import { Notification, NotificationType } from '../types';
import { ICONS } from '../constants';

interface NotificationFeedProps {
    notifications: Notification[];
}

const NotificationItem: React.FC<{ notification: Notification }> = ({ notification }) => {
    const typeClasses = {
        [NotificationType.SUCCESS]: 'text-green-400',
        [NotificationType.INFO]: 'text-cyan-400',
        [NotificationType.WARNING]: 'text-yellow-400',
        [NotificationType.ERROR]: 'text-red-400',
        [NotificationType.HEARTBEAT]: 'text-gray-500',
    };

    return (
        <div className={`flex items-start gap-3 text-sm py-1.5 ${typeClasses[notification.type]}`}>
            <div className="flex-shrink-0 font-mono text-gray-500 text-xs pt-0.5">
                {notification.timestamp.toLocaleTimeString()}
            </div>
            <div className="flex-grow">{notification.message}</div>
        </div>
    );
};

const NotificationFeed: React.FC<NotificationFeedProps> = ({ notifications }) => {
    return (
        <Card title="Notifications" icon={ICONS.notifications} className="flex-grow flex flex-col">
            <div className="flex-grow overflow-y-auto h-0 pr-2">
                {notifications.map(n => <NotificationItem key={n.id} notification={n} />)}
            </div>
        </Card>
    );
};

export default NotificationFeed;
