import { roadmapMonths } from "../data/constants";

function toDate(value) {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    return value;
  }

  if (typeof value?.toDate === "function") {
    return value.toDate();
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function formatDateLabel(value) {
  const date = toDate(value);

  if (!date) {
    return "No date";
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function getRoadmapStats(items) {
  const total = items.length;
  const completed = items.filter((item) => item.completed).length;
  const active = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    active,
    completionRate,
  };
}

export function getCurrentStreak(items = [], blogPosts = []) {
  const completionDays = new Set(
    [
      ...items.filter((item) => item.completed).map((item) => formatDayKey(item.completedAt)),
      ...blogPosts.map((post) => formatDayKey(post.createdAt)),
    ].filter(Boolean),
  );

  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  while (completionDays.has(formatDayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function formatDayKey(value) {
  const date = toDate(value);

  if (!date) {
    return "";
  }

  const normalized = new Date(date);
  normalized.setHours(0, 0, 0, 0);
  return normalized.toISOString().slice(0, 10);
}

export function getRoadmapProgressByLevel(items) {
  const groups = new Map();

  items.forEach((item) => {
    const key = item.levelTitle;

    if (!groups.has(key)) {
      groups.set(key, {
        levelTitle: item.levelTitle,
        levelNumber: item.levelNumber,
        total: 0,
        completed: 0,
        modules: new Set(),
      });
    }

    const current = groups.get(key);
    current.total += 1;
    current.completed += item.completed ? 1 : 0;
    current.modules.add(item.moduleTitle);
  });

  return Array.from(groups.values())
    .sort((left, right) => left.levelNumber - right.levelNumber)
    .map((group) => ({
      skill: `Level ${group.levelNumber} // ${group.levelTitle}`,
      progress: group.total > 0 ? Math.round((group.completed / group.total) * 100) : 0,
      domain: `${group.modules.size} modules`,
      xp: `${group.completed}/${group.total} complete`,
    }));
}

export function getMissionQueue(items) {
  return items
    .filter((item) => !item.completed)
    .slice()
    .sort((left, right) => left.order - right.order)
    .slice(0, 5)
    .map((item) => ({
      id: item.id,
      title: item.title,
      detail: `${item.moduleTitle} // ${item.plannedMonth}`,
      status: item.priority,
    }));
}

export function getActivityFeed(items, blogPosts) {
  const roadmapActivity = items
    .filter((item) => item.completed && item.completedAt)
    .map((item) => ({
      id: `roadmap-${item.id}`,
      title: `Completed ${item.title}`,
      stamp: formatDateLabel(item.completedAt),
      tag: item.moduleTitle,
      createdAt: toDate(item.completedAt),
    }));

  const blogActivity = blogPosts.map((post) => ({
    id: `blog-${post.id}`,
    title: `Published ${post.title}`,
    stamp: formatDateLabel(post.createdAt),
    tag: post.category || "Blog",
    createdAt: toDate(post.createdAt),
  }));

  return [...roadmapActivity, ...blogActivity]
    .filter((item) => item.createdAt)
    .sort((left, right) => right.createdAt - left.createdAt)
    .slice(0, 6);
}

export function getRecentBlogs(blogPosts) {
  return blogPosts
    .slice()
    .sort((left, right) => {
      const leftDate = toDate(left.createdAt)?.getTime() ?? 0;
      const rightDate = toDate(right.createdAt)?.getTime() ?? 0;
      return rightDate - leftDate;
    })
    .slice(0, 3)
    .map((post) => ({
      id: post.id,
      title: post.title,
      category: post.category || "Blog",
      excerpt: post.content?.slice(0, 120) || "No content yet.",
      readTime: `${Math.max(1, Math.ceil((post.content?.split(/\s+/).length || 0) / 180))} min read`,
    }));
}

export function buildTimelineSummary(items) {
  return roadmapMonths.map((month) => {
    const monthItems = items.filter((item) => item.plannedMonth === month);
    const completed = monthItems.filter((item) => item.completed).length;
    const total = monthItems.length;
    const modules = Array.from(new Set(monthItems.map((item) => item.moduleTitle)));

    return {
      month,
      label: monthItems[0]?.levelTitle || `${month} Roadmap`,
      progress: total > 0 ? Math.round((completed / total) * 100) : 0,
      status: total === 0 ? "Empty" : completed === total ? "Completed" : "In Progress",
      focus: `${total} planned checklist items for ${month}.`,
      wins: modules.slice(0, 4),
    };
  });
}

export function buildAnalyticsMonthly(items, blogPosts) {
  return roadmapMonths.map((month) => {
    const monthItems = items.filter((item) => item.plannedMonth === month);
    const completed = monthItems.filter((item) => item.completed).length;
    const blogs = blogPosts.filter((post) => getMonthName(post.createdAt) === month).length;

    return {
      month: month.slice(0, 3),
      total: monthItems.length,
      completed,
      pending: monthItems.length - completed,
      blogs,
    };
  });
}

function getMonthName(value) {
  const date = toDate(value);
  return date
    ? date.toLocaleDateString("en-US", {
        month: "long",
      })
    : "";
}

export function buildTrackDistribution(items) {
  const distribution = new Map();

  items.forEach((item) => {
    const key = item.levelTitle;

    if (!distribution.has(key)) {
      distribution.set(key, {
        area: key.length > 18 ? `${key.slice(0, 16)}…` : key,
        score: 0,
        total: 0,
      });
    }

    const current = distribution.get(key);
    current.total += 1;
    current.score += item.completed ? 1 : 0;
  });

  return Array.from(distribution.values())
    .slice(0, 6)
    .map((item) => ({
      area: item.area,
      score: item.total > 0 ? Math.round((item.score / item.total) * 100) : 0,
    }));
}

export function buildStatusBreakdown(items) {
  const completed = items.filter((item) => item.completed).length;
  const pending = items.filter((item) => !item.completed).length;

  return [
    { name: "Completed", value: completed, fill: "#67e8f9" },
    { name: "Pending", value: pending, fill: "#c084fc" },
  ];
}

export function buildInsights(items, blogPosts) {
  const stats = getRoadmapStats(items);
  const criticalPending = items.filter(
    (item) => !item.completed && item.priority === "Critical",
  ).length;
  const currentMonth = buildTimelineSummary(items).find((item) => item.month === getMonthName(new Date()));

  return [
    {
      title: "Roadmap Progress",
      value: `${stats.completionRate}%`,
      detail: `${stats.completed} of ${stats.total} roadmap items are complete.`,
    },
    {
      title: "Critical Pending",
      value: String(criticalPending),
      detail: "High-priority topics still waiting for execution.",
    },
    {
      title: "Blogs Published",
      value: String(blogPosts.length),
      detail: currentMonth ? `${currentMonth.month} is currently at ${currentMonth.progress}% completion.` : "No active month summary yet.",
    },
  ];
}
