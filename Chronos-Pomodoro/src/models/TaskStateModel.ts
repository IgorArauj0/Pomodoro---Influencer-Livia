import type { TaskModel } from './TaskModel';

// Modelo de estado principal para a aplicação Pomodoro
// Guarda as tarefas, o temporizador atual e as configurações de ciclo.
export type TaskStateModel = {
  // Lista completa das tasks criadas pelo usuário
  tasks: TaskModel[];

  // Segundos restantes do ciclo atual
  secondsRemaining: number;

  // Tempo restante formatado para exibição (por exemplo "25:00")
  formattedSecondsRemaining: string;

  // Task que está ativa no momento, ou null se nenhuma task estiver em progresso
  activeTask: TaskModel | null;

  // Ciclo atual do Pomodoro: 1 a 8
  // Pode ser usado para determinar se é tempo de trabalho, pausa curta ou pausa longa.
  currentCycle: number;

  // Configurações de duração dos ciclos, definidas pelo usuário ou valores padrões.
  config: {
    // duração do tempo de trabalho em segundos
    workTime: number;

    // duração da pausa curta em segundos
    shortBreakTime: number;

    // duração da pausa longa em segundos
    longBreakTime: number;
  };
};