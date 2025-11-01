const m0 = (function() {
    const callbacks = [];
    let scheduled = false;

    const execute = () => {
        callbacks.forEach(callback => callback());
        callbacks.length = 0;
        scheduled = false;
    };

    const schedule = () => {
        if (scheduled) return;
        scheduled = true;
        queueMicrotask(execute);
    }

    const trySchedule = () => {
        if (callbacks.length === 0 || scheduled) return;
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', schedule, { once: true });
        } else {
            schedule();
        }
    };

    return function(callback) {
        if (typeof callback === 'function') {
            callbacks.push(callback);
            trySchedule();
        }
    }
})();
