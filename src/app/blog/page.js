'use client';

import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';

// Sample data array
const data = [
    {
        id: 1,
        title: "Rangrezz",
        description: "Zikr: The Language of Memories, The Stage of Expressions ",
        image: "/static/images/cards/contemplative-reptile.jpg",
        modalContent: "Chitkara University takes pride in its rich legacy and vibrant culture, inviting you to dive into the enchanting experience of Rangrezz 2024. As Indias largest theatre festival, Rangrezz serves as a platform where memories transform into powerful performances. Here, emotions take center stage, and stories come to life, creating a unique tapestry of expression. Rangrezz 2024 embraces the theme Zikr: The Language of Memories, The Stage of Expressions and embraces participants to remember, reflect, and voice their innermost thoughts.",
        link: "",
        linkName: "",
    },
    {
        id: 2,
        title: "Gecko",
        description: "A type of lizard known for its adhesive toe pads.",
        image: "/static/images/cards/gecko.jpg",
        modalContent: "Geckos are small, nocturnal reptiles that can climb smooth surfaces.",
        link: "https://example.com",
        linkName: "Learn More",
    },
    {
        id: 3,
        title: "Iguana",
        description: "A large, herbivorous lizard native to Central and South America.",
        image: "/static/images/cards/iguana.jpg",
        modalContent: "Iguanas are popular as exotic pets but require special care and diet.",
        link: "",
        linkName: "",
    },
];

export default function Blog() {
    const [openModalId, setOpenModalId] = useState(null);

    const handleOpen = (id) => {
        setOpenModalId(id);
    };

    const handleClose = () => {
        setOpenModalId(null);
    };

    const cardStyle = {
        width: '100%',
        maxWidth: 345, 
        margin: 'auto', 
        cursor: 'pointer',
    };

    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: { xs: '90%', sm: '80%', md: '600px' }, // Responsive width for modal
        bgcolor: 'black',
        border: '2px solid #fff',
        boxShadow: 24,
        p: 4,
        color: 'white',
    };

    return (
        <>
            <Typography
                component="h2"
                variant="h2"
                textAlign="center"
                gutterBottom
                className="mb-16 mt-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight font-bold text-gray-900 dark:text-white"
            >
                Blog
            </Typography>
            <Grid container spacing={2} justifyContent="center" sx={{ maxWidth: '90%', mx: 'auto' }}>
                {data.map((item) => (
                    <Grid item key={item.id} xs={12} sm={6} md={4} lg={3}>
                        <Card sx={cardStyle} onClick={() => handleOpen(item.id)}>
                            <CardMedia
                                component="img"
                                alt={item.title}
                                height="140"
                                image={item.image}
                            />
                            <CardContent>
                                <Typography gutterBottom variant="h5" component="div">
                                    {item.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    {item.description}
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button size="small" onClick={() => handleOpen(item.id)}>
                                    Read More
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Modal */}
            {data.map((item) => (
                <Modal
                    key={item.id}
                    open={openModalId === item.id}
                    onClose={handleClose}
                    aria-labelledby={`modal-title-${item.id}`}
                    aria-describedby={`modal-description-${item.id}`}
                >
                    <Box sx={style}>
                        <Typography id={`modal-title-${item.id}`} variant="h6" component="h2">
                            {item.title}
                        </Typography>
                        <Typography id={`modal-description-${item.id}`} sx={{ mt: 2 }}>
                            {item.modalContent}
                        </Typography>
                        {item.link && item.linkName && (
                            <Link href={item.link} target="_blank" rel="noopener" sx={{ mt: 2 }}>
                                {item.linkName}
                            </Link>
                        )}
                    </Box>
                </Modal>
            ))}
        </>
    );
}