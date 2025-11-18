        // Array para almacenar las tareas
        let tasks = [];
        let currentFilter = 'all';
        let taskIdCounter = 0;

        // Función para agregar tarea
        function addTask() {
            const input = document.getElementById('taskInput');
            const taskText = input.value.trim();

            // Validación
            if (taskText === '') {
                alert('¡Debes escribir algo!');
                return;
            }

            // Crear objeto de tarea
            const task = {
                id: taskIdCounter++,
                text: taskText,
                completed: false,
                createdAt: new Date()
            };

            // Agregar al array
            tasks.push(task);

            // Limpiar input
            input.value = '';

            // Actualizar interfaz
            renderTasks();
            updateStats();
        }

        // Función para renderizar tareas
        function renderTasks() {
            const tasksList = document.getElementById('tasksList');
            
            // Filtrar tareas según el filtro actual
            let filteredTasks = tasks;
            if (currentFilter === 'completed') {
                filteredTasks = tasks.filter(task => task.completed);
            } else if (currentFilter === 'pending') {
                filteredTasks = tasks.filter(task => !task.completed);
            }

            // Si no hay tareas
            if (filteredTasks.length === 0) {
                tasksList.innerHTML = `
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M9 11l3 3L22 4" stroke-width="2" stroke-linecap="round"/>
                            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                        <p>No hay tareas ${currentFilter === 'all' ? '' : currentFilter === 'completed' ? 'completadas' : 'pendientes'}</p>
                    </div>
                `;
                return;
            }

            // Generar HTML para cada tarea
            const tasksHTML = filteredTasks.map(task => `
                <div class="task ${task.completed ? 'completed' : ''}">
                    <input type="checkbox" class="checkbox" 
                           ${task.completed ? 'checked' : ''} 
                           onchange="toggleTask(${task.id})">
                    <span class="task-text">${task.text}</span>
                    <button class="delete-btn" onclick="deleteTask(${task.id})">Eliminar</button>
                </div>
            `).join('');

            tasksList.innerHTML = tasksHTML;
        }

        // Función para marcar/desmarcar tarea
        function toggleTask(id) {
            // Encontrar la tarea por ID
            const task = tasks.find(t => t.id === id);
            if (task) {
                task.completed = !task.completed;
                renderTasks();
                updateStats();
            }
        }

        // Función para eliminar tarea
        function deleteTask(id) {
            // Filtrar el array para excluir la tarea con ese ID
            tasks = tasks.filter(t => t.id !== id);
            renderTasks();
            updateStats();
        }

        // Función para actualizar estadísticas
        function updateStats() {
            const total = tasks.length;
            const completed = tasks.filter(t => t.completed).length;
            const pending = total - completed;

            document.getElementById('totalTasks').textContent = total;
            document.getElementById('completedTasks').textContent = completed;
            document.getElementById('pendingTasks').textContent = pending;
        }

        // Función para filtrar tareas
        function filterTasks(filter) {
            currentFilter = filter;
            
            // Actualizar botones activos
            const buttons = document.querySelectorAll('.filter-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');

            renderTasks();
        }

        // Event listener para Enter en el input
        document.getElementById('taskInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });

        // Inicializar con algunas tareas de ejemplo
        tasks = [
            { id: taskIdCounter++, text: 'Aprender JavaScript', completed: true, createdAt: new Date() },
            { id: taskIdCounter++, text: 'Crear una web app', completed: false, createdAt: new Date() },
            { id: taskIdCounter++, text: 'Practicar CSS', completed: false, createdAt: new Date() }
        ];

        // Renderizar estado inicial
        renderTasks();
        updateStats();