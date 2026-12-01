package com.example.scheduleapi.service;

import com.example.scheduleapi.dto.Schedule;
import com.example.scheduleapi.exception.ScheduleArgumentNotValidException;
import com.example.scheduleapi.exception.ScheduleNotFoundException;
import com.example.scheduleapi.repository.ScheduleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ScheduleService {
    private final ScheduleRepository scheduleRepository;

    public ScheduleService(ScheduleRepository scheduleRepository) {
        this.scheduleRepository = scheduleRepository;
    }

    public List<Schedule> findAll(){
        return scheduleRepository.findAll();
    }

    public Schedule saveSchedule(Schedule schedule){
        //contentが空の場合のException
        if(schedule.getContent() == null || schedule.getContent().isEmpty()){
            throw new ScheduleArgumentNotValidException("content is empty");
        }

        if(schedule.getDate() == null){
            throw new ScheduleArgumentNotValidException("date is empty");
        }

        scheduleRepository.insertSchedule(schedule);
        return schedule;
    }

    public Schedule findById(long id){
        Schedule schedule = scheduleRepository.findById(id);

        if(schedule == null){
            throw new ScheduleNotFoundException(id);
        }
        return schedule;
    }

    public boolean delete(long id){
        if(!scheduleRepository.delete(id)){
            throw new ScheduleNotFoundException(id);
        }
        return true;
    }

    @Transactional
    public Schedule update(Schedule schedule, long id){
        //contentが空の場合
        if(schedule.getContent() == null || schedule.getContent().isEmpty()){
            throw new ScheduleArgumentNotValidException("content is empty");
        }

        if(schedule.getDate() == null){
            throw new ScheduleArgumentNotValidException("date is empty");
        }

        //指定されたIDが存在しない場合のバリデーション
        Schedule targetSchedule = scheduleRepository.findById(id);
        if(targetSchedule == null){
            throw new ScheduleNotFoundException(id);
        }
        schedule.setId(id);
        schedule.setCreatedAt(targetSchedule.getCreatedAt());
        return scheduleRepository.update(schedule);
    }
}
