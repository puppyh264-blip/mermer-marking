
import { LoveEvent, Comment, UserRole } from './types';

const STORAGE_KEY = 'mermer_data_v1';

const INITIAL_EVENTS: LoveEvent[] = [
  {
    id: '1',
    title: '最后一块排骨消失术',
    startTime: '2024-03-20 12:30',
    moodScore: 20,
    description: '我刚要把筷子伸向排骨，ta居然一秒夹走并吃掉了！甚至还打了个饱嗝。',
    location: '客厅',
    tags: ['抢食', '大猪蹄子'],
    images: ['#fee2e2'], // Solid color background
    likes: 5,
    comments: [
      {
        id: 'c1',
        author: 'Partner',
        content: '排骨太香了，没忍住，下次赔你一锅！',
        timestamp: Date.now() - 3600000,
      }
    ]
  }
];

export type ThemeColor = 'pink' | 'blue' | 'purple' | 'green' | 'orange';

class Store {
  private events: LoveEvent[] = [];
  private currentUser: UserRole = 'Me';
  private theme: ThemeColor = 'pink';
  private listeners: (() => void)[] = [];

  constructor() {
    this.load();
  }

  private load() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        this.events = data.events || INITIAL_EVENTS;
        this.theme = data.theme || 'pink';
      } catch (e) {
        this.events = INITIAL_EVENTS;
      }
    } else {
      this.events = INITIAL_EVENTS;
    }
  }

  private save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      events: this.events,
      theme: this.theme
    }));
  }

  getEvents() {
    return [...this.events].sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
  }

  getCurrentUser() { return this.currentUser; }
  getTheme() { return this.theme; }

  setTheme(color: ThemeColor) {
    this.theme = color;
    this.save();
    this.notify();
  }

  toggleUser() {
    this.currentUser = this.currentUser === 'Me' ? 'Partner' : 'Me';
    this.notify();
  }

  addEvent(event: LoveEvent) {
    this.events.push(event);
    this.save();
    this.notify();
  }

  addComment(eventId: string, content: string) {
    const event = this.events.find(e => e.id === eventId);
    if (event) {
      const newComment: Comment = {
        id: Math.random().toString(36).substr(2, 9),
        author: this.currentUser,
        content,
        timestamp: Date.now(),
      };
      event.comments.push(newComment);
      this.save();
      this.notify();
    }
  }

  addLike(eventId: string) {
    const event = this.events.find(e => e.id === eventId);
    if (event) {
      event.likes += 1;
      this.save();
      this.notify();
    }
  }

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  getMerLabel(score: number) {
    if (score <= 20) return 'mer不出来';
    if (score <= 40) return '低mer';
    if (score <= 60) return '中mer';
    if (score <= 80) return '大mer';
    return 'mer得不行';
  }
}

export const store = new Store();
