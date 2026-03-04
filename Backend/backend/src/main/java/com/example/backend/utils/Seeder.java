package com.example.backend.utils;


import com.example.backend.dao.ArmbandDAO;
import com.example.backend.dao.UserRepository;
import com.example.backend.models.Armband;
import com.example.backend.models.Category;
import com.example.backend.models.CustomUser;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public class Seeder {
    private ArmbandDAO armbandDAO;
    private UserRepository userRepository;

    public Seeder(ArmbandDAO armbandDAO, UserRepository userRepository) {
        this.armbandDAO = armbandDAO;
        this.userRepository = userRepository;
    }

    @EventListener
    public void seed(ContextRefreshedEvent event){
        this.seedArmbands();
    }

    private void seedArmbands(){
        Category categoryGoud = new Category("Goud");
        Category categoryZilver = new Category("Zilver");
        Category categoryKralen = new Category("Kralen");
        Category categoryTouw = new Category("Touw");

        Armband armband1 = new Armband("Zilver beach", "Zilver armband met zeedieren en schelpen", categoryZilver, "armband_image1.jpg", 15.99);
        Armband armband2 = new Armband("Goud beach", "Goude armband met zeedieren en schelpen", categoryGoud, "armband_image2.jpg", 15.99);
        Armband armband3 = new Armband("Goud parel", "Goude armband met witte parels", categoryGoud, "armband_image3.jpg", 19.99);
        Armband armband4 = new Armband("Zilver parel", "Zilvere armband met witte parels", categoryZilver, "armband_image4.jpg", 19.99);
        Armband armband5 = new Armband("Goud hartjes", "Goude armband met goude hartjes", categoryGoud, "armband_image5.jpg", 15.99);
        Armband armband6 = new Armband("Zilver hartjes", "Zilvere armband met zilvere hartjes", categoryZilver, "armband_image6.jpg", 15.99);
        Armband armband7 = new Armband("Goud dubbele armband", "Goude armband bestaande uit 2 ketting armbandjes", categoryGoud, "armband_image7.jpg", 18.99);
        Armband armband8 = new Armband("Zilver dubbele armband", "Zilvere armband bestaande uit 2 ketting armbandjes", categoryZilver, "armband_image8.jpg", 18.99);
        Armband armband9 = new Armband("Goud bangle", "Goude armband met een schubbe patroon", categoryGoud, "armband_image9.jpg", 19.99);
        Armband armband10 = new Armband("Zilver bangle", "Zilvere armband met een schubbe patroon", categoryZilver, "armband_image10.jpg", 19.99);
        Armband armband11 = new Armband("Gekleurde kralen", "Armband met verschillende kleuren en soorten kralen", categoryKralen, "armband_image11.jpg", 9.99);
        Armband armband12 = new Armband("Touwarmband met zoudwaterparel", "Touwarmband met roze en witte zoudwaterparel", categoryTouw, "armband_image12.jpg", 9.99);
        Armband armband13 = new Armband("Touwarmband met bloemenprint", "Touwarmband met roze en paarse bloemenprint en een witte parel", categoryTouw, "armband_image13.jpg", 19.99);
        Armband armband14 = new Armband("Touwarmband rood", "Basic touwarmband in het rood", categoryTouw, "armband_image14.jpg", 8.99);
        Armband armband15 = new Armband("Touwarmband met schelpjes", "Touwarmband met witte schelpjes", categoryTouw, "armband_image15.jpg", 19.99);
        Armband armband16 = new Armband("Multicolor kralen", "Armband met verschillende kleuren en soorten kralen", categoryKralen, "armband_image16.jpg", 11.99);
        Armband armband17 = new Armband("Parel kralen", "Armband met zoetwaterparels wit", categoryKralen, "armband_image17.jpg", 14.99);


        this.armbandDAO.createArmband(armband1);
        this.armbandDAO.createArmband(armband2);
        this.armbandDAO.createArmband(armband3);
        this.armbandDAO.createArmband(armband4);
        this.armbandDAO.createArmband(armband5);
        this.armbandDAO.createArmband(armband6);
        this.armbandDAO.createArmband(armband7);
        this.armbandDAO.createArmband(armband8);
        this.armbandDAO.createArmband(armband9);
        this.armbandDAO.createArmband(armband10);
        this.armbandDAO.createArmband(armband11);
        this.armbandDAO.createArmband(armband12);
        this.armbandDAO.createArmband(armband13);
        this.armbandDAO.createArmband(armband14);
        this.armbandDAO.createArmband(armband15);
        this.armbandDAO.createArmband(armband16);
        this.armbandDAO.createArmband(armband17);
    }
}
